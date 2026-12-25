import Foundation

@main
enum ReadingTests {
    static func main() throws {
        let fire = WordMeaning(text: "अग्निम्", roman: "agnim", meaning: "Agni")
        let praise = WordMeaning(text: "ईळे", roman: "īḷe", meaning: "I praise")
        let glossary = Glossary(sanskrit: ["अग्निमीळे": [fire, praise]], awadhi: [:])
        let lookup = glossary.lookup("अ॒ग्निमी॑ळे अन्य । अग्निमीळे ॥१॥", book: "rigveda-samhita")
        precondition(lookup.total == 3 && lookup.matched == 2)
        precondition(lookup.words.map(\.meaning) == ["Agni", "I praise", "Agni", "I praise"])
        precondition(glossary.lookup("अग्निमीळे", book: "ramcharitmanas").words.isEmpty)
        let a = Chapter(title: "I", hash: "a", count: 2, translated: 1)
        let b = Chapter(title: "II", hash: "b", count: 1, translated: 0)
        let first = Book(slug: "one", name: "One", original: "", aliases: "", chapters: [a,b])
        let second = Book(slug: "two", name: "Two", original: "", aliases: "", chapters: [b])
        let changed = Book(slug: "one", name: "One", original: "", aliases: "", chapters: [a,a])
        let beginning = Position(), middle = Position(verse: 1), end = Position(chapter: 1)
        var p = Preferences()
        p.set(beginning, in: first)
        precondition(first.previous(beginning) == nil && first.previous(end) == middle)
        precondition(p.advance(beginning, in: first) == middle)
        precondition(p.advance(middle, in: first) == end)
        precondition(p.advance(beginning, in: first) == end && p.resume(first) == end)
        p.set(beginning, in: second)
        p = try JSONDecoder().decode(Preferences.self, from: JSONEncoder().encode(p))
        precondition(p.showWords)
        p.showWords = false
        p = try JSONDecoder().decode(Preferences.self, from: JSONEncoder().encode(p))
        precondition(!p.showWords)
        precondition(p.resume(first) == end && p.resume(second) == beginning)
        precondition(p.resume(changed) == nil)
        precondition(p.advance(end, in: first) == beginning)
        p.repeatBook = false
        precondition(p.advance(beginning, in: second) == nil && p.bookmarks["two"]?.finished == true)
        precondition(!first.contains(Position(chapter: 2)) && !first.contains(Position(verse: -1)))
        p.quiet = true
        precondition(p.isQuiet(22) && p.isQuiet(0) && !p.isQuiet(7))
        p.from = 9
        p.until = 12
        precondition(!p.isQuiet(8) && p.isQuiet(9) && !p.isQuiet(12))
        var clock = Countdown(seconds: 2, last: 0)
        precondition(!clock.tick(now: 1, enabled: true))
        precondition(!clock.tick(now: 2, enabled: false))
        precondition(!clock.tick(now: 500, enabled: true))
        precondition(clock.tick(now: 501, enabled: true))
        print("Navigation, per-book progress, changed sources, quiet hours and countdown passed.")
    }
}
