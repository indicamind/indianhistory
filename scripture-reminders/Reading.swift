import Foundation

struct Verse: Decodable {
    let id, text, roman: String
    let meaning, explanation: String?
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
    var selected = "bhagavad-gita"
    var bookmarks = [String: Bookmark]()
    var interval = 30
    var size = 21
    var roman = false
    var english = true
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

    // Only a deliberate advance of the pending passage changes the stored place.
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

    init(_ url: URL) throws {
        root = url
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
