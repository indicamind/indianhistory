import AppKit
import SwiftUI

private var labels: [String: String] = [:]
func label(_ english: String) -> String { labels[english] ?? english }

func unlocked() -> Bool {
    guard let info = CGSessionCopyCurrentDictionary() as? [String: Any] else { return false }
    return info[kCGSessionOnConsoleKey as String] as? Bool == true &&
        info["CGSSessionScreenIsLocked"] as? Bool != true
}

final class ReadingPanel: NSPanel {
    override var canBecomeKey: Bool { true }

    // Wait for click or drag before handing the press to SwiftUI. Otherwise
    // buttons and selectable text can capture the drag before the window does.
    private var press: NSEvent?
    private var dragging = false

    override func sendEvent(_ event: NSEvent) {
        switch event.type {
        case .leftMouseDown:
            dragging = false
            press = event.modifierFlags.contains(.shift) ? nil : event
            if press != nil { return }
        case .leftMouseDragged, .leftMouseUp:
            guard let down = press else { break }
            let anchor = down.locationInWindow
            let dx = event.locationInWindow.x - anchor.x
            let dy = event.locationInWindow.y - anchor.y
            if hypot(dx, dy) >= 4 { dragging = true }
            if event.type == .leftMouseUp { press = nil }
            if dragging {
                setFrameOrigin(NSPoint(x: frame.minX + dx, y: frame.minY + dy))
            } else if event.type == .leftMouseUp {
                // Native controls can enter a tracking loop during mouseDown.
                NSApp.postEvent(event, atStart: true)
                super.sendEvent(down)
            }
            return
        default: break
        }
        super.sendEvent(event)
    }

    // Esc should not silently count a reading or hide a pending passage.
    override func cancelOperation(_ sender: Any?) {}
}

// The panel stays nonactivating, even when another app has keyboard focus.
final class PanelContent: NSHostingView<AnyView> {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
}

final class Reader: NSObject, ObservableObject {
    let library: Library
    let settingsURL: URL
    @Published var prefs: Preferences
    @Published var position = Position()
    @Published var verse: Verse?
    @Published var error = ""
    @Published var configuring = false
    private var clock = Countdown()
    private var panel: ReadingPanel!
    private var item: NSStatusItem!
    private var timer: Timer?
    private var chapterKey = ""
    private var passages = [Verse]()
    private var retry = false

    init(library: Library, settings: URL) throws {
        self.library = library
        settingsURL = settings
        prefs = FileManager.default.fileExists(atPath: settings.path)
            ? try JSONDecoder().decode(Preferences.self, from: Data(contentsOf: settings))
            : Preferences()
        super.init()
        if !library.books.contains(where: { $0.slug == prefs.selected }) {
            prefs.selected = library.books[0].slug
            configuring = true
        }
        if prefs.resume(book) == nil { configuring = true }
    }

    var book: Book { library.books.first { $0.slug == prefs.selected }! }
    var reviewing: Bool { position != prefs.resume(book) }
    var finished: Bool { prefs.bookmarks[book.slug]?.finished == true }
    var quiet: Bool { prefs.isQuiet(Calendar.current.component(.hour, from: Date())) }

    func start() {
        panel = ReadingPanel(contentRect: .zero, styleMask: [.borderless,.nonactivatingPanel],
                             backing: .buffered, defer: false)
        panel.isFloatingPanel = true
        panel.hidesOnDeactivate = false
        panel.isMovable = true
        panel.isMovableByWindowBackground = false
        panel.hasShadow = true
        panel.backgroundColor = .clear
        panel.isOpaque = false
        panel.level = .floating
        panel.collectionBehavior = [.canJoinAllSpaces,.fullScreenAuxiliary,.ignoresCycle]
        let area = NSScreen.main?.visibleFrame ?? NSRect(x: 0, y: 0, width: 900, height: 700)
        let size = NSSize(width: min(510, area.width-28), height: min(610, area.height-28))
        let content = PanelContent(rootView: AnyView(ReaderView(reader: self)
            .frame(width: size.width, height: size.height)))
        panel.contentView = content
        panel.setFrame(NSRect(x: area.maxX-size.width-14, y: area.maxY-size.height-14,
                              width: size.width, height: size.height), display: true)
        item = NSStatusBar.system.statusItem(withLength: NSStatusItem.squareLength)
        item.button?.image = NSImage(systemSymbolName: "book.closed", accessibilityDescription: label("Scripture Reminders"))
        updateMenu()
        if !FileManager.default.fileExists(atPath: settingsURL.path) { configuring = true }
        if configuring {
            if unlocked() { settings() } else { retry = true }
        }
        timer = Timer.scheduledTimer(withTimeInterval: 1, repeats: true) { [weak self] _ in self?.tick() }
        tick()
    }

    func updateMenu() {
        let menu = NSMenu()
        let status = menu.addItem(withTitle: book.name, action: nil, keyEquivalent: "")
        status.isEnabled = false
        func command(_ name: String, _ action: Selector) {
            menu.addItem(withTitle: name, action: action, keyEquivalent: "").target = self
        }
        command(label("Read now"), #selector(show))
        command(label("Settings"), #selector(settings))
        command(prefs.paused ? label("Resume") : label("Pause"), #selector(togglePause))
        menu.addItem(.separator())
        command(label("Quit"), #selector(quit))
        item.menu = menu
        item.button?.appearsDisabled = prefs.paused
    }

    func save() {
        do {
            try JSONEncoder().encode(prefs).write(to: settingsURL, options: .atomic)
            updateMenu()
        } catch {
            self.error = label("Could not save") + " · " + error.localizedDescription
            panel.orderFrontRegardless()
        }
    }

    func tick() {
        let active = unlocked()
        if !active && panel.isVisible {
            retry = true
            panel.orderOut(nil)
        }
        if active && retry {
            retry = false
            if configuring { settings() } else { clock.seconds = 0 }
        }
        let enabled = active && !panel.isVisible && !prefs.paused && !quiet && !finished
        if clock.tick(now: ProcessInfo.processInfo.systemUptime, enabled: enabled) { show() }
        item.button?.toolTip = book.name + " · " + (prefs.paused ? label("Paused") : finished ? label("Finished") :
            quiet ? label("Quiet hours") : panel.isVisible ? label("Reading") : "\(Int(ceil(clock.seconds / 60))) " + label("min"))
    }

    @objc func settings() {
        guard unlocked() else { return }
        configuring = true
        panel.makeKeyAndOrderFront(nil)
    }

    @objc func togglePause() {
        prefs.paused.toggle()
        if prefs.paused { dismiss(after: 0) }
        save()
    }

    @objc func quit() { NSApp.terminate(nil) }

    @objc func show() {
        guard unlocked() else { return }
        guard let pending = prefs.resume(book), !finished else { settings(); return }
        display(pending)
    }

    private func display(_ p: Position) {
        configuring = false
        do {
            let key = book.slug + "/\(p.chapter)"
            if chapterKey != key {
                passages = try library.load(book, p.chapter)
                chapterKey = key
            }
            position = p
            verse = passages[p.verse]
        } catch {
            verse = nil
            self.error = error.localizedDescription
        }
        panel.orderFrontRegardless()
    }

    func previous() {
        if let earlier = book.previous(position) { display(earlier) }
    }

    func advance(immediate: Bool) {
        guard unlocked(), verse != nil else { return }
        if reviewing {
            if immediate { show() } else { dismiss(after: prefs.interval) }
            return
        }
        let next = prefs.advance(position, in: book)
        save()
        guard error.isEmpty else { return }
        if immediate, let next { display(next) } else { dismiss(after: prefs.interval) }
    }

    func dismiss(after minutes: Int) {
        clock.seconds = Double(minutes * 60)
        panel.orderOut(nil)
    }

    func apply(_ new: Preferences, _ book: Book, _ start: Position) {
        guard book.contains(start) else { return }
        prefs = new
        prefs.set(start, in: book)
        save()
        show()
    }
}

struct ReaderView: View {
    @ObservedObject var reader: Reader
    var body: some View {
        VStack(spacing: 0) {
            HStack {
                HStack {
                    Image(systemName: "line.3.horizontal")
                    Text(label("Scripture Reminders")).font(.caption.bold()).tracking(1.5)
                    Spacer()
                    if reader.prefs.paused { Text(label("Paused")).font(.caption) }
                }
                .padding(.vertical, 16)
                .help(label("Drag to move"))
                if !reader.configuring {
                    Button(action: reader.settings) { Image(systemName: "slider.horizontal.3") }
                        .help(label("Settings"))
                }
                Button {
                    if reader.configuring || reader.verse == nil { reader.dismiss(after: reader.prefs.interval) }
                    else { reader.advance(immediate: false) }
                } label: { Image(systemName: "xmark") }
                .help(reader.configuring || reader.reviewing ? label("Close") : label("Mark read and close"))
            }
            .foregroundStyle(.secondary).buttonStyle(.plain).padding(.horizontal, 18)
            Divider()
            if !reader.error.isEmpty {
                Text(reader.error).foregroundStyle(.red).padding()
                Button(label("Close")) { reader.error = "" }
            }
            if reader.configuring {
                SettingsView(reader: reader, prefs: reader.prefs)
            } else if let v = reader.verse {
                PassageView(reader: reader, verse: v).id(reader.book.slug + v.id)
            }
        }
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .top)
        .background(Color(nsColor: .windowBackgroundColor))
        .clipShape(RoundedRectangle(cornerRadius: 17))
        .overlay(RoundedRectangle(cornerRadius: 17).stroke(.secondary.opacity(0.3)))
        .tint(.orange)
    }
}

struct PassageView: View {
    @ObservedObject var reader: Reader
    let verse: Verse
    var body: some View {
        let b = reader.book
        let p = reader.position
        let prefs = reader.prefs
        let size = CGFloat(prefs.size)
        VStack(alignment: .leading, spacing: 8) {
            Text(b.name).font(.system(size: 23, weight: .semibold, design: .serif))
            Text(b.chapters[p.chapter].title).lineLimit(2).foregroundStyle(.secondary)
            HStack {
                Text((reader.reviewing ? label("Review") + "  ·  " : "") + verse.id).bold()
                Spacer()
                Text("\(b.offset(p) + 1) / \(b.total)").monospacedDigit()
            }.font(.callout)
            ProgressView(value: Double(b.offset(p) + 1), total: Double(b.total))
        }.padding(18)
        ScrollView {
            VStack(alignment: .leading, spacing: 16) {
                Text(verse.text).font(.system(size: size)).lineSpacing(6)
                if prefs.roman {
                    Text(verse.roman).font(.system(size: size * 0.82, design: .serif)).italic()
                }
                if prefs.english, let meaning = verse.meaning {
                    Divider()
                    Text(meaning).font(.system(size: size * 0.86, design: .serif)).lineSpacing(4)
                }
                if prefs.showWords {
                    let matches = reader.library.glossary.lookup(verse.text, book: b.slug)
                    Divider()
                    HStack {
                        Text(label("Word meanings")).bold()
                        Spacer()
                        Text(label("Words matched") + " · \(matches.matched) / \(matches.total)")
                            .font(.caption).foregroundStyle(.secondary)
                    }
                    LazyVStack(alignment: .leading, spacing: 8) {
                        ForEach(matches.words.indices, id: \.self) { i in
                            let word = matches.words[i]
                            HStack(alignment: .firstTextBaseline, spacing: 12) {
                                VStack(alignment: .leading) {
                                    Text(word.text).font(.system(size: size * 0.9))
                                    if prefs.roman {
                                        Text(word.roman).italic().foregroundStyle(.secondary)
                                    }
                                }.frame(maxWidth: .infinity, alignment: .leading)
                                Text(word.meaning).frame(maxWidth: .infinity, alignment: .leading)
                            }.font(.system(size: size * 0.8))
                        }
                    }
                }
                if prefs.notes, let note = verse.explanation {
                    Text(note).font(.system(size: size * 0.75)).foregroundStyle(.secondary).lineSpacing(3)
                }
                if (prefs.english || prefs.notes) && verse.meaning == nil {
                    Text(label("No English translation yet")).font(.callout).foregroundStyle(.secondary)
                }
                if let credit = b.attribution, !credit.isEmpty {
                    Text(credit).font(.caption).foregroundStyle(.secondary)
                }
            }
            .textSelection(.enabled).frame(maxWidth: .infinity, alignment: .leading)
            .padding(.horizontal, 20).padding(.bottom, 16)
        }
        Divider()
        HStack {
            Button(label("Previous"), action: reader.previous).disabled(b.previous(p) == nil)
            Menu(label("Snooze")) {
                ForEach([5, 10, 15, 30, 60], id: \.self) { minutes in
                    Button("\(minutes) " + label("min")) { reader.dismiss(after: minutes) }
                }
            }.fixedSize()
            Spacer()
            Button(label("Done")) { reader.advance(immediate: false) }
            Button(reader.reviewing ? label("Return") : b.next(p) == nil && !prefs.repeatBook ? label("Finish") : label("Next")) {
                reader.advance(immediate: true)
            }.buttonStyle(.borderedProminent)
        }.padding(16)
    }
}

struct SettingsView: View {
    @ObservedObject var reader: Reader
    @State var prefs: Preferences
    @State private var search = ""
    @State private var start = Position()
    @State private var entry = "1"

    var book: Book { reader.library.books.first { $0.slug == prefs.selected }! }
    var results: [Book] {
        reader.library.books.filter { b in
            search.isEmpty || [b.name,b.slug,b.aliases,b.original].contains { $0.localizedStandardContains(search) }
        }
    }
    var target: Position {
        let number = Int(entry.trimmingCharacters(in: .whitespaces)) ?? 0
        return Position(chapter: start.chapter, verse: max(0, number) - 1)
    }

    func select(_ b: Book) {
        prefs.selected = b.slug
        start = prefs.resume(b) ?? Position()
        entry = String(start.verse + 1)
    }

    var body: some View {
        ScrollView {
            VStack(alignment: .leading, spacing: 12) {
                TextField(label("Search scriptures"), text: $search)
                    .textFieldStyle(.roundedBorder)
                if !search.isEmpty {
                    ScrollView {
                        LazyVStack(alignment: .leading) {
                            if results.isEmpty { Text(label("No matches")).foregroundStyle(.secondary) }
                            ForEach(results, id: \.slug) { b in
                                Button { select(b); search = "" } label: {
                                    Text(b.name).frame(maxWidth: .infinity, alignment: .leading)
                                }.buttonStyle(.plain).padding(5)
                            }
                        }
                    }.frame(maxHeight: 110)
                }
                Picker(label("Scripture"), selection: Binding(get: { prefs.selected }, set: { slug in
                    if let b = reader.library.books.first(where: { $0.slug == slug }) { select(b) }
                })) {
                    ForEach(reader.library.books, id: \.slug) { b in Text(b.name).tag(b.slug) }
                }
                if prefs.resume(book) == nil {
                    Text(label("Chapter changed. Choose where to resume.")).foregroundStyle(.orange)
                } else if prefs.bookmarks[book.slug]?.finished == true {
                    Text(label("Finished")).foregroundStyle(.secondary)
                }
                let ch = book.chapters[start.chapter]
                HStack {
                    Picker(label("Chapter"), selection: Binding(get: { start.chapter }, set: {
                        start.chapter = $0
                        entry = "1"
                    })) {
                        ForEach(book.chapters.indices, id: \.self) { i in
                            Text("\(i + 1) / \(book.chapters.count)").tag(i)
                        }
                    }.fixedSize()
                    Spacer()
                    Text(label("Verse"))
                    TextField("1", text: $entry).frame(width: 68)
                    Text("/ \(ch.count)").monospacedDigit()
                }
                Text(ch.title).lineLimit(1).foregroundStyle(.secondary)
                Text(label("Passages with English") + "  ·  \(ch.translated) / \(ch.count)").font(.caption)
                Divider()
                HStack {
                    Stepper(label("Interval") + " \(prefs.interval) " + label("min"), value: $prefs.interval, in: 1...240)
                    Spacer()
                    Stepper(label("Text size") + " \(prefs.size)", value: $prefs.size, in: 14...36)
                }
                HStack {
                    Toggle(label("Transliteration"), isOn: $prefs.roman)
                    Toggle(label("English"), isOn: $prefs.english)
                    Toggle(label("Explanations"), isOn: $prefs.notes)
                }
                Toggle(label("Word meanings"), isOn: $prefs.showWords)
                Toggle(label("Repeat book"), isOn: $prefs.repeatBook)
                HStack {
                    Toggle(label("Quiet hours"), isOn: $prefs.quiet)
                    if prefs.quiet {
                        Picker(label("From"),selection: $prefs.from) {
                            ForEach(0..<24) { Text(String(format: "%02d:00", $0)).tag($0) }
                        }
                        Picker(label("To"),selection: $prefs.until) {
                            ForEach(0..<24) { Text(String(format: "%02d:00", $0)).tag($0) }
                        }
                    }
                }
                Toggle(label("Pause"), isOn: $prefs.paused)
                Spacer(minLength: 0)
                HStack {
                    Button(label("Beginning")) { start = Position(); entry = "1" }
                    Button(label("Resume")) { select(book) }.disabled(prefs.resume(book) == nil)
                    Spacer()
                    Button(label("Save and read")) { reader.apply(prefs, book, target) }
                        .buttonStyle(.borderedProminent)
                        .disabled(!book.contains(target) || !search.isEmpty || (prefs.quiet && prefs.from == prefs.until))
                }
            }.padding(18)
        }.onAppear { select(reader.book) }
    }
}

func run() throws {
    guard CommandLine.arguments.count > 1 else { throw CocoaError(.fileNoSuchFile) }
    let library = try Library(URL(fileURLWithPath: CommandLine.arguments[1]))
    let tables = try JSONDecoder().decode([String: [String: String]].self,
        from: Data(contentsOf: library.root.appendingPathComponent("labels.json")))
    let language = Locale.preferredLanguages.first?.split(separator: "-").first.map(String.init) ?? "en"
    labels = tables[language] ?? [:]
    if CommandLine.arguments.contains("--check") {
        var count = 0
        for b in library.books {
            for i in b.chapters.indices {
                let verses = try library.load(b,i)
                precondition(verses.allSatisfy { !$0.text.isEmpty })
                precondition(verses.filter { $0.meaning != nil }.count == b.chapters[i].translated)
                count += verses.count
            }
        }
        print("Verified \(library.books.count) scriptures and \(count) passages.")
        return
    }
    let support = try FileManager.default.url(for: .applicationSupportDirectory, in: .userDomainMask,
                                               appropriateFor: nil, create: true)
        .appendingPathComponent("IndiaHistory/ScriptureReminders")
    try FileManager.default.createDirectory(at: support, withIntermediateDirectories: true)
    let lock = open(support.appendingPathComponent("reader.lock").path, O_CREAT | O_RDWR, 0o600)
    guard lock >= 0, flock(lock, LOCK_EX | LOCK_NB) == 0 else {
        fputs("Scripture Reminders is already running or its state directory is unavailable.\n", stderr)
        exit(1)
    }
    // Only the running reader owns the cache. Never remove another instance’s active snapshot.
    let cache = library.root.deletingLastPathComponent()
    let cacheRoot = FileManager.default.urls(for: .cachesDirectory, in: .userDomainMask).first?
        .appendingPathComponent("IndiaHistory/ScriptureReminders", isDirectory: true)
    if cache.standardizedFileURL.path == cacheRoot?.standardizedFileURL.path {
        let children = (try? FileManager.default.contentsOfDirectory(at: cache, includingPropertiesForKeys: nil)) ?? []
        for child in children where child.lastPathComponent != library.root.lastPathComponent {
            if child.lastPathComponent.range(of: "^library-[0-9a-f]{64}$", options: .regularExpression) != nil {
                try? FileManager.default.removeItem(at: child)
            }
        }
    }
    let app = NSApplication.shared
    app.setActivationPolicy(.accessory)
    let reader = try Reader(library: library, settings: support.appendingPathComponent("reading.json"))
    reader.start()
    app.run()
}
do { try run() } catch {
    fputs("Could not open Scripture Reminders: \(error)\n", stderr)
    exit(1)
}
