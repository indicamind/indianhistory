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
    weak var reader: Reader?
    private var resize: PanelLayout.Resize?
    private var expandedSize: CGSize?
    var compact: Bool { expandedSize != nil }
    private var visibleArea: NSRect {
        screen?.visibleFrame ?? NSScreen.main?.visibleFrame ?? frame
    }

    func setCompact(_ small: Bool) {
        guard small != compact, let bodyView = contentView as? PanelBody else { return }
        let size = small ? PanelLayout.compactSize : (expandedSize ?? frame.size)
        expandedSize = small ? frame.size : nil
        if small { makeFirstResponder(nil) }
        bodyView.compact = small
        setFrame(PanelLayout.fit(size, at: frame, in: visibleArea), display: true)
        invalidateCursorRects(for: bodyView)
    }

    override func sendEvent(_ event: NSEvent) {
        switch event.type {
        case .keyDown:
            // Keep navigation local to the reading panel. Leave editing and
            // selection shortcuts to the first responder.
            guard !compact, let reader, !reader.configuring, reader.verse != nil,
                  reader.error.isEmpty,
                  event.modifierFlags.intersection([.command, .control, .option, .shift]).isEmpty,
                  let key = event.specialKey, key == .leftArrow || key == .rightArrow else { break }
            guard !event.isARepeat, unlocked() else { return }
            if key == .leftArrow { reader.previous() } else { reader.advance(immediate: true) }
            return
        case .leftMouseDown:
            resize = compact ? nil : PanelLayout.Resize(frame, at: convertPoint(toScreen: event.locationInWindow))
            if resize != nil { return }
        case .leftMouseDragged, .leftMouseUp:
            guard let resize else { break }
            let pointer = convertPoint(toScreen: event.locationInWindow)
            setFrame(resize.target(pointer, in: visibleArea), display: true)
            if event.type == .leftMouseUp { self.resize = nil }
            return
        default: break
        }
        super.sendEvent(event)
    }

    // Esc should not silently count a reading or hide a pending passage.
    override func cancelOperation(_ sender: Any?) {}
}

final class PanelContent<Content: View>: NSHostingView<Content> {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
}

// Keep the expanded host at its current size while hidden so scroll position
// and unsaved settings survive a round trip through the compact view.
final class PanelBody: NSView {
    private let expandedView: NSView
    private let compactView: NSView

    var compact = false {
        didSet {
            expandedView.isHidden = compact
            compactView.isHidden = !compact
            needsLayout = true
        }
    }

    init(reader: Reader) {
        expandedView = PanelContent(rootView: ReaderView(reader: reader))
        compactView = PanelContent(rootView: CompactView(reader: reader))
        super.init(frame: .zero)
        addSubview(expandedView)
        compactView.isHidden = true
        addSubview(compactView)
    }

    required init?(coder: NSCoder) { nil }

    override func layout() {
        super.layout()
        (compact ? compactView : expandedView).frame = bounds
    }

    override func resetCursorRects() {
        super.resetCursorRects()
        guard !compact else { return }
        let b = PanelLayout.border, w = bounds.width, h = bounds.height
        for x in [CGFloat.zero, w - b] {
            addCursorRect(NSRect(x: x, y: b, width: b, height: h - 2*b), cursor: .resizeLeftRight)
        }
        for y in [CGFloat.zero, h - b] {
            addCursorRect(NSRect(x: b, y: y, width: w - 2*b, height: b), cursor: .resizeUpDown)
            for x in [CGFloat.zero, w - b] {
                let cursor: NSCursor
                if #available(macOS 15, *) {
                    cursor = .frameResize(position: y == 0 ? (x == 0 ? .bottomLeft : .bottomRight)
                                                           : (x == 0 ? .topLeft : .topRight), directions: .all)
                } else { cursor = .crosshair }
                addCursorRect(NSRect(x: x, y: y, width: b, height: b), cursor: cursor)
            }
        }
    }
}

// Use in empty spaces or text-only areas with the rendered lines excluded.
struct DragSpace: NSViewRepresentable {
    var lines: [CGRect] = []

    final class Surface: NSView {
        var lines: [CGRect] = []
        override var isFlipped: Bool { true }
        override func hitTest(_ point: NSPoint) -> NSView? {
            let local = convert(point, from: superview)
            guard !lines.contains(where: { $0.contains(local) }) else { return nil }
            return super.hitTest(point)
        }
        override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
        override func mouseDown(with event: NSEvent) { window?.performDrag(with: event) }
        override func resetCursorRects() {
            let visible = bounds.intersection(visibleRect)
            guard !visible.isEmpty else { return }
            for gap in PanelLayout.gaps(in: visible, excluding: lines) {
                addCursorRect(gap, cursor: .openHand)
            }
        }
    }
    func makeNSView(context: Context) -> Surface {
        let view = Surface()
        if lines.isEmpty { view.toolTip = label("Drag to move") }
        return view
    }
    func updateNSView(_ view: Surface, context: Context) {
        guard view.lines != lines else { return }
        view.lines = lines
        view.window?.invalidateCursorRects(for: view)
    }
}

private extension View {
    @ViewBuilder func draggableGaps() -> some View {
        if #available(macOS 14, *) {
            overlayPreferenceValue(Text.LayoutKey.self) { layouts in
                GeometryReader { area in
                    // Use each line's bounds so the unused end of a wrapped
                    // line can move the window without stealing text selection.
                    let lines = layouts.flatMap { text in
                        let origin = area[text.origin]
                        return text.layout.map { line in
                            line.typographicBounds.rect.offsetBy(dx: origin.x, dy: origin.y)
                                .insetBy(dx: -2, dy: -1)
                        }
                    }
                    if !lines.isEmpty { DragSpace(lines: lines) }
                }
            }
        } else {
            self
        }
    }
}

// Overlay scrollbars float inside the viewport. Leave their full width
// inside the scrolling content even when the thumb is temporarily hidden.
private var scrollbarInset: CGFloat {
    NSScroller.scrollerWidth(for: .regular, scrollerStyle: .overlay) + 4
}

// A taller panel can leave space below the last line. Only that surplus
// space is a drag surface, leaving the scrollable content interactive.
struct PanelScroll<Content: View>: View {
    @ViewBuilder var content: Content
    var body: some View {
        GeometryReader { area in
            ScrollView {
                VStack(spacing: 0) {
                    content
                    Spacer(minLength: 0).frame(maxWidth: .infinity).overlay(DragSpace())
                }
                .frame(minHeight: area.size.height)
                .padding(.trailing, scrollbarInset)
            }.padding(.horizontal, 15) // Keep scroll bars clear of both drag margins.
        }
    }
}

struct CompactView: View {
    @ObservedObject var reader: Reader
    var body: some View {
        HStack(spacing: 0) {
            HStack(spacing: 8) {
                Image(systemName: "book.closed.fill").foregroundStyle(.orange)
                VStack(alignment: .leading, spacing: 1) {
                    Text(reader.book.name).font(.callout.bold()).lineLimit(1)
                    Text(reader.configuring ? label("Settings") : reader.verse?.id ?? "")
                        .font(.caption).foregroundStyle(.secondary).lineLimit(1)
                }
            }
            .padding(.leading, 12)
            .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .leading)
            .overlay(DragSpace())

            Button(action: reader.restore) {
                Image(systemName: "arrow.up.left.and.arrow.down.right")
                    .frame(width: 46, height: PanelLayout.compactSize.height).contentShape(Rectangle())
            }.buttonStyle(.plain).help(label("Restore")).accessibilityLabel(label("Restore"))
        }
        .background(Color(nsColor: .windowBackgroundColor))
        .clipShape(RoundedRectangle(cornerRadius: 10))
        .overlay(RoundedRectangle(cornerRadius: 10).stroke(.secondary.opacity(0.3)))
    }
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
    private var returnPosition: Position?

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
    var finished: Bool { prefs.bookmarks[book.slug]?.finished == true }
    var quiet: Bool { prefs.isQuiet(Calendar.current.component(.hour, from: Date())) }

    func start() {
        panel = ReadingPanel(contentRect: .zero, styleMask: [.borderless,.nonactivatingPanel],
                             backing: .buffered, defer: false)
        panel.reader = self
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
        panel.contentView = PanelBody(reader: self)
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
        command(label("Read now"), #selector(readNow))
        command(label("Settings"), #selector(settings))
        command(prefs.paused ? label("Resume") : label("Pause"), #selector(togglePause))
        menu.addItem(.separator())
        command(label("Quit"), #selector(quit))
        item.menu = menu
        item.button?.appearsDisabled = prefs.paused
    }

    @discardableResult
    func save(_ changes: Preferences? = nil) -> Bool {
        do {
            try JSONEncoder().encode(changes ?? prefs).write(to: settingsURL, options: .atomic)
            if let changes { prefs = changes }
            updateMenu()
            return true
        } catch {
            self.error = label("Could not save") + " · " + error.localizedDescription
            panel.orderFrontRegardless()
            return false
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
            if panel.compact { panel.orderFrontRegardless() }
            else if configuring { settings() }
            else { clock.seconds = 0 }
        }
        let enabled = active && !panel.isVisible && !prefs.paused && !quiet && !finished
        if clock.tick(now: ProcessInfo.processInfo.systemUptime, enabled: enabled) { show() }
        item.button?.toolTip = book.name + " · " + (prefs.paused ? label("Paused") : finished ? label("Finished") :
            quiet ? label("Quiet hours") : panel.isVisible ? label("Reading") : "\(Int(ceil(clock.seconds / 60))) " + label("min"))
    }

    func minimize() { panel.setCompact(true) }
    func restore() { panel.setCompact(false) }

    @objc func settings() {
        guard unlocked() else { return }
        if !configuring {
            returnPosition = panel.isVisible && verse != nil ? position : nil
        }
        restore()
        configuring = true
        panel.makeKeyAndOrderFront(nil)
    }

    func back() {
        guard unlocked() else { return }
        if let returnPosition {
            display(returnPosition)
        } else if !finished, let pending = prefs.resume(book) {
            display(pending)
        } else {
            dismiss(after: prefs.interval)
        }
    }

    @objc func togglePause() {
        prefs.paused.toggle()
        if prefs.paused { dismiss(after: 0) }
        save()
    }

    @objc func quit() { NSApp.terminate(nil) }

    @objc func readNow() {
        show()
        if panel.isVisible { panel.makeKey() }
    }

    @objc func show() {
        guard unlocked() else { return }
        restore()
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
        guard unlocked(), verse != nil else { return }
        var changes = prefs
        guard let earlier = changes.moveBack(in: book), save(changes) else { return }
        display(earlier)
    }

    func advance(immediate: Bool) {
        guard unlocked(), verse != nil else { return }
        var changes = prefs
        let next = changes.advance(position, in: book)
        guard save(changes) else { return }
        if immediate, let next { display(next) } else { dismiss(after: prefs.interval) }
    }

    func dismiss(after minutes: Int) {
        configuring = false
        returnPosition = nil
        clock.seconds = Double(minutes * 60)
        panel.orderOut(nil)
    }
}

struct ReminderIntervalControl: View {
    @ObservedObject var reader: Reader

    private func option(_ minutes: Int) -> some View {
        let duration = "\(minutes) " + label("min")
        return Button {
            guard reader.prefs.interval != minutes else { return }
            var changes = reader.prefs
            changes.interval = minutes
            reader.save(changes)
        } label: {
            if minutes == reader.prefs.interval {
                Label(duration, systemImage: "checkmark")
            } else {
                Text(duration)
            }
        }
    }

    var body: some View {
        let duration = "\(reader.prefs.interval) " + label("min")
        let title = label("Reminder interval after closing")
        Menu {
            ForEach(reader.prefs.reminderShortcuts, id: \.self) { option($0) }
            Divider()
            ForEach(Preferences.reminderGroups, id: \.self) { group in
                Menu("\(group.lowerBound)–\(group.upperBound) " + label("min")) {
                    ForEach(group, id: \.self) { option($0) }
                }
            }
        } label: {
            HStack(spacing: 5) {
                Image(systemName: "timer")
                Text(duration).font(.caption.monospacedDigit())
            }
        }
        .menuStyle(.borderlessButton).fixedSize()
        .padding(.horizontal, 7).frame(height: 26)
        .background(.secondary.opacity(0.10), in: RoundedRectangle(cornerRadius: 7))
        .accessibilityLabel(title).accessibilityValue(duration)
        .help(title + " · " + duration)
    }
}

struct TextSizeControls: View {
    @ObservedObject var reader: Reader

    private func button(_ step: Int) -> some View {
        let target = reader.prefs.size + step
        let title = label("Text size") + (step < 0 ? " −1" : " +1")
        return Button {
            var changes = reader.prefs
            changes.size = target
            reader.save(changes)
        } label: {
            Text(step < 0 ? "A−" : "A+")
                .font(.system(size: step < 0 ? 12 : 15, weight: .semibold))
                .frame(width: 30, height: 26).contentShape(Rectangle())
        }
        .disabled(!Preferences.textSizes.contains(target))
        .help(title).accessibilityLabel(title)
    }

    var body: some View {
        HStack(spacing: 0) {
            button(-1)
            Text("\(reader.prefs.size)").font(.caption.monospacedDigit())
                .frame(width: 22)
                .accessibilityLabel(label("Text size"))
                .accessibilityValue(String(reader.prefs.size))
            button(1)
        }
        .fixedSize()
        .background(.secondary.opacity(0.10), in: RoundedRectangle(cornerRadius: 7))
    }
}

struct ReaderView: View {
    @ObservedObject var reader: Reader
    var body: some View {
        VStack(spacing: 0) {
            HStack {
                if reader.configuring {
                    Button(action: reader.back) {
                        Image(systemName: "chevron.backward")
                            .frame(width: 24, height: 24).contentShape(Rectangle())
                    }.help(label("Back")).accessibilityLabel(label("Back"))
                }
                HStack {
                    if #available(macOS 13, *) {
                        ViewThatFits(in: .horizontal) {
                            Text(label("Scripture Reminders")).font(.caption.bold()).tracking(1.5).fixedSize()
                            Image(systemName: "book.closed").accessibilityLabel(label("Scripture Reminders"))
                        }
                    } else {
                        Text(label("Scripture Reminders")).font(.caption.bold()).lineLimit(1)
                    }
                    DragSpace().frame(minWidth: 28, minHeight: 32, maxHeight: 32).layoutPriority(-1)
                    if reader.prefs.paused {
                        Text(label("Paused")).font(.caption).lineLimit(1)
                            .minimumScaleFactor(0.8).layoutPriority(1)
                    }
                }
                .frame(height: 46)
                if !reader.configuring && reader.verse != nil {
                    ReminderIntervalControl(reader: reader)
                    TextSizeControls(reader: reader)
                }
                Button(action: reader.minimize) {
                    Image(systemName: "minus").frame(width: 22, height: 22).contentShape(Rectangle())
                }.help(label("Minimize")).accessibilityLabel(label("Minimize"))
                if !reader.configuring {
                    Button(action: reader.settings) { Image(systemName: "slider.horizontal.3") }
                        .help(label("Settings"))
                }
                Button {
                    if reader.configuring || reader.verse == nil { reader.dismiss(after: reader.prefs.interval) }
                    else { reader.advance(immediate: false) }
                } label: { Image(systemName: "xmark") }
                .help(reader.configuring || reader.verse == nil ? label("Close") : label("Mark read and close"))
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
        .overlay(alignment: .leading) {
            DragSpace().frame(width: 8).padding([.leading, .vertical], PanelLayout.border)
        }
        .overlay(alignment: .trailing) {
            DragSpace().frame(width: 8).padding([.trailing, .vertical], PanelLayout.border)
        }
        .background(Color(nsColor: .windowBackgroundColor))
        .clipShape(RoundedRectangle(cornerRadius: 17))
        .overlay(RoundedRectangle(cornerRadius: 17).stroke(.secondary.opacity(0.3)))
        .tint(.orange)
    }
}

// Paginate on measured line boundaries so even a long passage stays still
// while the word list scrolls. A page change never advances the bookmark.
private struct PassagePages {
    let text: NSAttributedString
    let lines: [CGRect]
    let pages: [Range<Int>]

    init(verse: Verse, prefs: Preferences, credit: String?, area: CGSize) {
        let size = CGFloat(prefs.size)
        let content = NSMutableAttributedString()
        func append(_ value: String, _ font: NSFont, secondary: Bool = false, spacing: CGFloat = 0) {
            guard !value.isEmpty else { return }
            let style = NSMutableParagraphStyle()
            style.lineSpacing = spacing
            style.paragraphSpacing = 10
            if content.length > 0 {
                content.append(NSAttributedString(string: "\n", attributes: content.attributes(at: content.length-1, effectiveRange: nil)))
            }
            content.append(NSAttributedString(string: value, attributes: [
                .font: font, .paragraphStyle: style,
                .foregroundColor: secondary ? NSColor.secondaryLabelColor : NSColor.labelColor
            ]))
        }
        func serif(_ points: CGFloat) -> NSFont {
            let font = NSFont.systemFont(ofSize: points)
            guard let descriptor = font.fontDescriptor.withDesign(.serif) else { return font }
            return NSFont(descriptor: descriptor, size: points) ?? font
        }
        append(verse.text, .systemFont(ofSize: size), spacing: 5)
        if prefs.roman {
            append(verse.roman, NSFontManager.shared.convert(serif(size * 0.82), toHaveTrait: .italicFontMask), secondary: true)
        }
        if prefs.english, let meaning = verse.meaning {
            append(meaning, serif(size * 0.86), spacing: 4)
        }
        if prefs.notes, let note = verse.explanation {
            append(note, .systemFont(ofSize: size * 0.75), secondary: true, spacing: 3)
        }
        if (prefs.english || prefs.notes) && verse.meaning == nil {
            append(label("No English translation yet"), .systemFont(ofSize: 13), secondary: true)
        }
        if let credit { append(credit, .systemFont(ofSize: 11), secondary: true) }
        text = content

        let storage = NSTextStorage(attributedString: content)
        let layout = NSLayoutManager()
        let container = NSTextContainer(containerSize: CGSize(width: max(1, area.width), height: CGFloat.greatestFiniteMagnitude))
        container.lineFragmentPadding = 0
        layout.addTextContainer(container)
        storage.addLayoutManager(layout)
        var rects = [CGRect]()
        layout.enumerateLineFragments(forGlyphRange: layout.glyphRange(for: container)) { _, rect, _, _, _ in
            rects.append(rect)
        }
        lines = rects
        pages = PanelLayout.pages(for: rects, height: area.height)
    }
}

// A plain, selectable text view with no enclosing scroll view. The page
// viewport clips at the last complete line, even between two paragraphs.
private struct FixedPassage: NSViewRepresentable {
    let text: NSAttributedString
    let top: CGFloat
    let fullHeight: CGFloat

    final class Viewport: NSView {
        let body = NSTextView()
        var top: CGFloat = 0
        var fullHeight: CGFloat = 0
        override var isFlipped: Bool { true }
        override func layout() {
            super.layout()
            body.frame = CGRect(x: 0, y: -top, width: bounds.width, height: fullHeight)
        }
    }
    func makeNSView(context: Context) -> Viewport {
        let view = Viewport()
        view.wantsLayer = true
        view.layer?.masksToBounds = true
        let body = view.body
        body.isEditable = false
        body.isSelectable = true
        body.drawsBackground = false
        body.isVerticallyResizable = false
        body.textContainerInset = .zero
        body.textContainer?.lineFragmentPadding = 0
        body.textContainer?.widthTracksTextView = true
        body.textContainer?.heightTracksTextView = false
        view.addSubview(body)
        return view
    }
    func updateNSView(_ view: Viewport, context: Context) {
        if view.body.attributedString() != text { view.body.textStorage?.setAttributedString(text) }
        view.top = top
        view.fullHeight = fullHeight
        view.needsLayout = true
    }
}

private struct ReadingContent: View {
    let verse: Verse
    let prefs: Preferences
    let credit: String?
    let matches: (words: [WordMeaning], matched: Int, total: Int)
    @State private var firstLine = 0

    var body: some View {
        GeometryReader { area in
            let width = max(1, area.size.width - 40)
            let height = PanelLayout.passageHeight(area.size.height, showWords: prefs.showWords,
                                                   hasMatches: !matches.words.isEmpty)
            let layout = PassagePages(verse: verse, prefs: prefs, credit: credit,
                                      area: CGSize(width: width, height: height))
            VStack(spacing: 0) {
                if let last = layout.lines.last {
                    let page = layout.pages.lastIndex { $0.lowerBound <= firstLine } ?? 0
                    let range = layout.pages[page]
                    let top = layout.lines[range.lowerBound].minY
                    let bottom = layout.lines[range.upperBound-1].maxY
                    FixedPassage(text: layout.text, top: top, fullHeight: ceil(last.maxY) + 12)
                        .frame(width: width, height: ceil(bottom-top))
                        .overlay(DragSpace(lines: layout.lines[range].map {
                            $0.offsetBy(dx: 0, dy: -top).insetBy(dx: -2, dy: -1)
                        }))
                    if layout.pages.count > 1 {
                        DragSpace().frame(height: max(0, height - PanelLayout.pagerHeight - ceil(bottom-top)))
                        HStack(spacing: 10) {
                            Button { firstLine = layout.pages[page-1].lowerBound } label: {
                                Image(systemName: "chevron.up").frame(width: 24, height: 22).contentShape(Rectangle())
                            }.disabled(page == 0).accessibilityLabel(label("Previous"))
                            Text("\(page+1) / \(layout.pages.count)").monospacedDigit()
                            Button { firstLine = layout.pages[page+1].lowerBound } label: {
                                Image(systemName: "chevron.down").frame(width: 24, height: 22).contentShape(Rectangle())
                            }.disabled(page+1 == layout.pages.count).accessibilityLabel(label("Next"))
                        }.buttonStyle(.plain).font(.caption.bold()).frame(height: PanelLayout.pagerHeight)
                    }
                }
                if prefs.showWords {
                    Divider().padding(.horizontal, 20).padding(.top, 5)
                    HStack {
                        Text(label("Word meanings")).bold()
                        Spacer()
                        Text(label("Words matched") + " · \(matches.matched) / \(matches.total)")
                            .font(.caption).foregroundStyle(.secondary)
                    }.lineLimit(1).minimumScaleFactor(0.7)
                        .padding(.horizontal, 20).frame(height: 28).draggableGaps()
                    if !matches.words.isEmpty {
                        PanelScroll {
                            LazyVStack(alignment: .leading, spacing: 8) {
                                ForEach(matches.words.indices, id: \.self) { i in
                                    wordRow(matches.words[i])
                                }
                            }.padding(.horizontal, 5).padding(.bottom, 12)
                        }
                    }
                }
                if !prefs.showWords || matches.words.isEmpty {
                    Spacer(minLength: 0).frame(maxWidth: .infinity).overlay(DragSpace())
                }
            }
        }
    }

    private func wordRow(_ word: WordMeaning) -> some View {
        let size = CGFloat(prefs.size)
        return HStack(alignment: .firstTextBaseline, spacing: 12) {
            VStack(alignment: .leading) {
                Text(word.text).font(.system(size: size * 0.9))
                if prefs.roman {
                    Text(word.roman).italic().foregroundStyle(.secondary)
                }
            }.frame(maxWidth: .infinity, alignment: .leading)
            Text(word.meaning).frame(maxWidth: .infinity, alignment: .leading)
        }
        .font(.system(size: size * 0.8)).lineLimit(nil)
        .fixedSize(horizontal: false, vertical: true).textSelection(.enabled).draggableGaps()
    }
}


struct PassageView: View {
    @ObservedObject var reader: Reader
    let verse: Verse
    var body: some View {
        let b = reader.book
        let p = reader.position
        let prefs = reader.prefs
        GeometryReader { area in
            let short = area.size.height < 400
            VStack(spacing: 0) {
                VStack(alignment: .leading, spacing: short ? 2 : 8) {
                    Text(b.name).font(.system(size: short ? 16 : 23, weight: .semibold, design: .serif)).lineLimit(short ? 1 : 2)
                    Text(b.chapters[p.chapter].title).lineLimit(short ? 1 : 2).foregroundStyle(.secondary)
                    HStack {
                        Text(verse.id).bold()
                        if short {
                            ProgressView(value: Double(b.offset(p) + 1), total: Double(b.total))
                        } else {
                            Spacer().frame(height: 16).overlay {
                                if #unavailable(macOS 14) { DragSpace() }
                            }
                        }
                        Text("\(b.offset(p) + 1) / \(b.total)").monospacedDigit()
                    }.font(.callout)
                }
                .padding(.horizontal, 18).padding(.vertical, short ? 4 : 10)
                .draggableGaps()
                .overlay(alignment: .top) {
                    if #unavailable(macOS 14) { DragSpace().frame(height: 16) }
                }
                if !short {
                    ProgressView(value: Double(b.offset(p) + 1), total: Double(b.total))
                        .padding(.horizontal, 18)
                }
                DragSpace().frame(height: short ? 5 : 14)
                ReadingContent(verse: verse, prefs: prefs, credit: b.attribution,
                               matches: prefs.showWords ? reader.library.glossary.lookup(verse, book: b.slug) : ([], 0, 0))
            }
        }
        Divider()
        HStack {
            Button(label("Previous"), action: reader.previous).disabled(b.previous(p) == nil)
            Menu(label("Snooze")) {
                ForEach([5, 10, 15, 30, 60], id: \.self) { minutes in
                    Button("\(minutes) " + label("min")) { reader.dismiss(after: minutes) }
                }
            }.fixedSize()
            Spacer().frame(height: 26).overlay(DragSpace())
            Button(label("Done")) { reader.advance(immediate: false) }
            Button(b.next(p) == nil && !prefs.repeatBook ? label("Finish") : label("Next")) {
                reader.advance(immediate: true)
            }.buttonStyle(.borderedProminent)
        }.padding(.horizontal, 16).padding(.vertical, 8)
    }
}

struct SettingsView: View {
    @ObservedObject var reader: Reader
    @State var prefs: Preferences
    @State private var search = ""
    @State private var start = Position()
    @State private var entry = "1"
    @State private var restart = false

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
    var changes: Preferences? {
        guard search.isEmpty else { return nil }
        return prefs.changes(from: reader.prefs, in: book, at: target, restart: restart)
    }

    func select(_ b: Book) {
        restart = false
        prefs.selected = b.slug
        start = prefs.resume(b) ?? Position()
        entry = String(start.verse + 1)
    }

    var body: some View {
        PanelScroll {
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
                        }.padding(.trailing, scrollbarInset)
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
                    Spacer().frame(height: 20).overlay(DragSpace())
                    Text(label("Verse"))
                    TextField("1", text: $entry).frame(width: 68)
                    Text("/ \(ch.count)").monospacedDigit()
                }
                Text(ch.title).lineLimit(1).foregroundStyle(.secondary)
                Text(label("Passages with English") + "  ·  \(ch.translated) / \(ch.count)").font(.caption)
                Divider()
                HStack {
                    Stepper(label("Interval") + " \(prefs.interval) " + label("min"), value: $prefs.interval, in: Preferences.reminderMinutes)
                    Spacer().frame(height: 20).overlay(DragSpace())
                    Stepper(label("Text size") + " \(prefs.size)", value: $prefs.size, in: Preferences.textSizes)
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
                    Button(label("Beginning")) { start = Position(); entry = "1"; restart = true }
                    Button(label("Resume")) { select(book) }.disabled(prefs.resume(book) == nil)
                    Spacer().frame(height: 26).overlay(DragSpace())
                    Button(label("Save and read")) {
                        if let changes, reader.save(changes) { reader.show() }
                    }
                    .buttonStyle(.borderedProminent)
                    .disabled(changes == nil)
                }
            }.padding(.horizontal, 3).padding(.vertical, 18)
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
        var covered = 0, matched = 0, total = 0, contextual = 0
        let report = CommandLine.arguments.contains("--coverage")
        if report { print("book\tpassages\tfully_matched\tverse_specific\tmatched_forms\ttotal_forms\tfirst_incomplete") }
        for b in library.books {
            let start = (count, covered, contextual, matched, total)
            var firstIncomplete: String?
            for i in b.chapters.indices {
                let verses = try library.load(b,i)
                precondition(verses.allSatisfy { !$0.text.isEmpty })
                precondition(verses.filter { $0.meaning != nil }.count == b.chapters[i].translated)
                for verse in verses {
                    let result = library.glossary.lookup(verse, book: b.slug)
                    if verse.words != nil { contextual += 1 }
                    if result.total > 0 && result.matched == result.total { covered += 1 }
                    if firstIncomplete == nil && result.matched < result.total { firstIncomplete = verse.id }
                    matched += result.matched
                    total += result.total
                }
                count += verses.count
            }
            if report {
                let counts = [count-start.0, covered-start.1, contextual-start.2, matched-start.3, total-start.4]
                print(([b.slug] + counts.map(String.init) + [firstIncomplete ?? ""]).joined(separator: "\t"))
            }
        }
        print("Verified \(library.books.count) scriptures and \(count) passages.")
        print("Word meanings cover \(matched) of \(total) written forms. \(covered) passages have all forms matched, including \(contextual) with verse-specific meanings.")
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
