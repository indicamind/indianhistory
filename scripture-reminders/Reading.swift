import CoreGraphics
import Foundation

// AppKit uses bottom-left origins for both the panel and screen rectangles.
struct PanelLayout {
    static let compactSize = CGSize(width: 232, height: 46)
    static let minimum = CGSize(width: 400, height: 340)
    static let border: CGFloat = 7

    static let pagerHeight: CGFloat = 26

    static func passageHeight(_ height: CGFloat, showWords: Bool, hasMatches: Bool) -> CGFloat {
        guard showWords else { return height }
        // The fixed heading needs 34 points. Leave at least one large
        // Devanagari line below it when there are matches to scroll.
        return height - (hasMatches ? min(150, max(88, height * 0.30)) : 34)
    }

    static func pages(for lines: [CGRect], height: CGFloat) -> [Range<Int>] {
        guard let last = lines.last else { return [] }
        if last.maxY <= height { return [lines.indices] }
        let pageHeight = height - pagerHeight
        var pages = [Range<Int>]()
        var start = 0
        for i in lines.indices.dropFirst() {
            if lines[i].maxY - lines[start].minY > pageHeight {
                pages.append(start..<i)
                start = i
            }
        }
        pages.append(start..<lines.count)
        return pages
    }


    // Split the visible area around text lines so the open-hand cursor and
    // the draggable regions stay out of both columns of the glossary.
    static func gaps(in area: CGRect, excluding lines: [CGRect]) -> [CGRect] {
        var gaps = [area]
        for line in lines where line.intersects(area) {
            gaps = gaps.flatMap { gap -> [CGRect] in
                let cut = gap.intersection(line)
                guard !cut.isEmpty else { return [gap] }
                return [
                    CGRect(x: gap.minX, y: gap.minY, width: gap.width, height: cut.minY - gap.minY),
                    CGRect(x: gap.minX, y: cut.maxY, width: gap.width, height: gap.maxY - cut.maxY),
                    CGRect(x: gap.minX, y: cut.minY, width: cut.minX - gap.minX, height: cut.height),
                    CGRect(x: cut.maxX, y: cut.minY, width: gap.maxX - cut.maxX, height: cut.height)
                ].filter { !$0.isEmpty }
            }
        }
        return gaps
    }

    static func fit(_ size: CGSize, at frame: CGRect, in screen: CGRect) -> CGRect {
        let width = min(size.width, screen.width), height = min(size.height, screen.height)
        return CGRect(x: max(screen.minX, min(frame.maxX, screen.maxX) - width),
                      y: max(screen.minY, min(frame.maxY, screen.maxY) - height),
                      width: width, height: height)
    }

    struct Resize {
        let frame: CGRect
        let start: CGPoint
        let left, right, top, bottom: Bool

        init?(_ frame: CGRect, at point: CGPoint) {
            self.frame = frame
            start = point
            left = point.x <= frame.minX + border
            right = point.x >= frame.maxX - border
            bottom = point.y <= frame.minY + border
            top = point.y >= frame.maxY - border
            if !(left || right || top || bottom) { return nil }
        }

        func target(_ point: CGPoint, in screen: CGRect) -> CGRect {
            let dx = point.x - start.x, dy = point.y - start.y
            let x0 = left ? min(frame.maxX - minimum.width, max(screen.minX, frame.minX + dx)) : frame.minX
            let x1 = right ? max(frame.minX + minimum.width, min(screen.maxX, frame.maxX + dx)) : frame.maxX
            let y0 = bottom ? min(frame.maxY - minimum.height, max(screen.minY, frame.minY + dy)) : frame.minY
            let y1 = top ? max(frame.minY + minimum.height, min(screen.maxY, frame.maxY + dy)) : frame.maxY
            return CGRect(x: x0, y: y0, width: x1 - x0, height: y1 - y0)
        }
    }
}

struct WordMeaning: Decodable {
    let text, roman, meaning: String
}

struct Glossary: Decodable {
    let sanskrit, awadhi: [String: [WordMeaning]]

    func lookup(_ verse: Verse, book: String) -> (words: [WordMeaning], matched: Int, total: Int) {
        if let groups = verse.words {
            return (groups.flatMap { $0 }, groups.count, groups.count)
        }
        return lookup(verse.text, book: book)
    }

    func lookup(_ text: String, book: String) -> (words: [WordMeaning], matched: Int, total: Int) {
        let dictionary = book == "ramcharitmanas" ? awadhi : sanskrit
        var words = [WordMeaning]()
        var token = ""
        var total = 0, matched = 0
        func flush() {
            guard !token.isEmpty else { return }
            total += 1
            if let parts = dictionary[token] {
                words.append(contentsOf: parts)
                matched += 1
            }
            token = ""
        }
        // Match scripts/scripture-glosses.js. A Vedic kampa marker can
        // separate a consonant from its ending. Plain digits still delimit words.
        var source = text.precomposedStringWithCanonicalMapping
        if source.unicodeScalars.contains(where: { $0 == "ꣳ" || $0 == "ꣷ" }) {
            source = source.replacingOccurrences(of: "(२?३)?[ꣳꣷ]", with: "ं$1", options: .regularExpression)
        }
        if source.unicodeScalars.contains("\u{0952}") {
            for marker in ["१\u{0952}\u{0951}", "३\u{0952}\u{0951}"] {
                source = source.replacingOccurrences(of: marker, with: "", options: .literal)
            }
        }
        for scalar in source.unicodeScalars {
            switch scalar.value {
            // Ignore Vedic accents and invisible joiners within a word.
            case 0x951...0x957, 0x1CD0...0x1CFF, 0xA8E0...0xA8FF, 0x200B...0x200D: continue
            case 0x900...0x963: token.unicodeScalars.append(scalar)
            default: flush()
            }
        }
        flush()
        return (words, matched, total)
    }
}

struct Verse: Decodable {
    let id, text, roman: String
    let meaning, explanation: String?
    let words: [[WordMeaning]]?
}

struct Chapter: Decodable {
    let title, hash: String
    let count, translated: Int
}

struct Book: Decodable {
    let slug, name, original, aliases: String
    let chapters: [Chapter]
    var attribution: String? = nil

    func contains(_ p: Position) -> Bool {
        chapters.indices.contains(p.chapter) && (0..<chapters[p.chapter].count).contains(p.verse)
    }

    func next(_ p: Position) -> Position? {
        let q = Position(chapter: p.chapter, verse: p.verse + 1)
        if contains(q) { return q }
        let chapter = Position(chapter: p.chapter + 1)
        return contains(chapter) ? chapter : nil
    }

    func previous(_ p: Position) -> Position? {
        if p.verse > 0 { return Position(chapter: p.chapter, verse: p.verse - 1) }
        if p.chapter == 0 { return nil }
        return Position(chapter: p.chapter - 1, verse: chapters[p.chapter - 1].count - 1)
    }

    var total: Int { chapters.reduce(0) { $0 + $1.count } }
    func offset(_ p: Position) -> Int { chapters.prefix(p.chapter).reduce(p.verse) { $0 + $1.count } }
}

struct Position: Codable, Equatable {
    var chapter = 0
    var verse = 0
}

struct Bookmark: Codable {
    var pending: Position
    var hash: String
    var finished = false
}

struct Preferences: Codable {
    static let textSizes = 14...36
    static let reminderMinutes = 1...240
    static let reminderGroups = stride(from: reminderMinutes.lowerBound, through: reminderMinutes.upperBound, by: 30)
        .map { $0...min($0 + 29, reminderMinutes.upperBound) }
    var reminderShortcuts: [Int] {
        // Keep a custom selection visible at the top level of the menu.
        Set([1, 5, 10, 15, 20, 30, 45, 60, 90, 120, 180, 240, interval]).sorted()
    }
    var selected = "bhagavad-gita"
    var bookmarks = [String: Bookmark]()
    var interval = 30
    var size = 21
    var roman = false
    var english = true
    // Older saved preferences have no word-meanings key.
    private var wordMeanings: Bool?
    var showWords: Bool {
        get { wordMeanings ?? true }
        set { wordMeanings = newValue }
    }
    var notes = false
    var paused = false
    var repeatBook = true
    var quiet = false
    var from = 22
    var until = 7

    func isQuiet(_ hour: Int) -> Bool {
        guard quiet, from != until else { return false }
        return from < until ? (from..<until).contains(hour) : hour >= from || hour < until
    }

    mutating func set(_ p: Position, in book: Book, finished: Bool = false) {
        precondition(book.contains(p))
        selected = book.slug
        bookmarks[book.slug] = Bookmark(pending: p, hash: book.chapters[p.chapter].hash, finished: finished)
    }

    func resume(_ book: Book) -> Position? {
        guard let mark = bookmarks[book.slug] else { return Position() }
        guard book.contains(mark.pending), book.chapters[mark.pending.chapter].hash == mark.hash else { return nil }
        return mark.pending
    }

    // Compare the effective settings, including the default for older saved
    // word-meaning preferences, and the parsed position shown in the form.
    func changes(from saved: Preferences, in book: Book, at target: Position,
                 restart: Bool = false) -> Preferences? {
        guard selected == book.slug, book.contains(target), !quiet || from != until else { return nil }
        let original = saved.resume(book)
        let reset = restart && (original == nil || saved.bookmarks[book.slug]?.finished == true)
        guard reset || target != (original ?? Position()) || selected != saved.selected ||
            interval != saved.interval || size != saved.size || roman != saved.roman ||
            english != saved.english || notes != saved.notes || showWords != saved.showWords ||
            repeatBook != saved.repeatBook || paused != saved.paused || quiet != saved.quiet ||
            from != saved.from || until != saved.until else { return nil }
        var result = self
        result.set(target, in: book)
        return result
    }

    mutating func moveBack(in book: Book) -> Position? {
        guard let current = resume(book), let earlier = book.previous(current) else { return nil }
        set(earlier, in: book)
        return earlier
    }

    mutating func advance(_ displayed: Position, in book: Book) -> Position? {
        guard let pending = resume(book) else { return nil }
        guard displayed == pending else { return pending }
        let next = book.next(pending) ?? (repeatBook ? Position() : nil)
        set(next ?? pending, in: book, finished: next == nil)
        return next
    }
}

struct Countdown {
    var seconds: TimeInterval = 0
    var last = ProcessInfo.processInfo.systemUptime

    mutating func tick(now: TimeInterval, enabled: Bool) -> Bool {
        let elapsed = now - last
        last = now
        guard enabled else { return false }
        // A long scheduling gap can mean sleep or a suspended user session.
        if elapsed > 0 && elapsed < 3 { seconds = max(0, seconds - elapsed) }
        return seconds == 0
    }
}

struct Library {
    let root: URL
    let books: [Book]
    let glossary: Glossary

    init(_ url: URL) throws {
        root = url
        glossary = try JSONDecoder().decode(Glossary.self, from: Data(contentsOf: url.appendingPathComponent("words.json")))
        books = try JSONDecoder().decode([Book].self, from: Data(contentsOf: url.appendingPathComponent("index.json")))
        guard !books.isEmpty, books.allSatisfy({ !$0.chapters.isEmpty && $0.chapters.allSatisfy { $0.count > 0 } })
        else { throw CocoaError(.fileReadCorruptFile) }
    }

    func load(_ book: Book, _ chapter: Int) throws -> [Verse] {
        let file = root.appendingPathComponent(book.slug).appendingPathComponent("\(chapter + 1).json")
        let verses = try JSONDecoder().decode([Verse].self, from: Data(contentsOf: file))
        guard verses.count == book.chapters[chapter].count else { throw CocoaError(.fileReadCorruptFile) }
        return verses
    }
}
