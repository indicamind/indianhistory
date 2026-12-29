import CoreGraphics
import Foundation

@main
enum ReadingTests {
    static func main() throws {
        let screen = CGRect(x: -1200, y: 30, width: 1200, height: 870)
        let frame = CGRect(x: -600, y: 200, width: 510, height: 610)
        let small = PanelLayout.fit(PanelLayout.compactSize, at: frame, in: screen)
        precondition(small.maxX == frame.maxX && small.maxY == frame.maxY)
        precondition(PanelLayout.fit(frame.size, at: small, in: screen) == frame)
        let moved = CGRect(origin: screen.origin, size: small.size)
        precondition(PanelLayout.fit(frame.size, at: moved, in: screen).origin == screen.origin)
        precondition(PanelLayout.Resize(frame, at: CGPoint(x: frame.midX, y: frame.midY)) == nil)
        let edge = PanelLayout.Resize(frame, at: CGPoint(x: frame.maxX - 2, y: frame.midY))!
        let wider = edge.target(CGPoint(x: 300, y: 20), in: screen)
        precondition(wider.origin == frame.origin && wider.maxX == screen.maxX && wider.height == frame.height)
        let corner = PanelLayout.Resize(frame, at: frame.origin)!
        let smaller = corner.target(CGPoint(x: -100, y: 800), in: screen)
        precondition(smaller.size == PanelLayout.minimum && smaller.maxX == frame.maxX && smaller.maxY == frame.maxY)

        // Long passages turn at line boundaries without hiding the glossary.
        let textLines = (0..<9).map { CGRect(x: 0, y: $0 * 20, width: 350, height: 20) }
        let withWords = PanelLayout.passageHeight(200, showWords: true, hasMatches: true)
        precondition(PanelLayout.pages(for: textLines, height: withWords) == [0..<4, 4..<8, 8..<9])
        let withoutWords = PanelLayout.passageHeight(200, showWords: false, hasMatches: false)
        precondition(PanelLayout.pages(for: textLines, height: withoutWords) == [0..<9])
        precondition(PanelLayout.passageHeight(200, showWords: true, hasMatches: false) == 166)
        let largeLines = (0..<3).map { CGRect(x: 0, y: $0 * 60, width: 350, height: 60) }
        let smallArea = PanelLayout.passageHeight(178, showWords: true, hasMatches: true)
        precondition(PanelLayout.pages(for: largeLines, height: smallArea) == [0..<1, 1..<2, 2..<3])
        precondition(PanelLayout.pages(for: [], height: 0).isEmpty)

        // A scrolled word list with a wrapped line and two columns.
        let viewport = CGRect(x: 0, y: 120, width: 400, height: 180)
        let lines = [CGRect(x: 0, y: 110, width: 380, height: 25),
                     CGRect(x: 0, y: 135, width: 160, height: 25),
                     CGRect(x: 5, y: 175, width: 50, height: 20),
                     CGRect(x: 205, y: 177, width: 85, height: 20)]
        let gaps = PanelLayout.gaps(in: viewport, excluding: lines)
        func draggable(_ x: CGFloat, _ y: CGFloat) -> Bool {
            gaps.contains { $0.contains(CGPoint(x: x, y: y)) }
        }
        precondition(!draggable(300, 128) && draggable(300, 145) && draggable(60, 168))
        precondition(!draggable(25, 180) && draggable(175, 180) && !draggable(215, 180))
        precondition(gaps.allSatisfy { viewport.contains($0) })

        let fire = WordMeaning(text: "अग्निम्", roman: "agnim", meaning: "Agni")
        let praise = WordMeaning(text: "ईळे", roman: "īḷe", meaning: "I praise")
        let glossary = Glossary(sanskrit: ["अग्निमीळे": [fire, praise]], awadhi: [:])
        let lookup = glossary.lookup("अ॒ग्निमी॑ळे अन्य । अग्निमीळे ॥१॥", book: "rigveda-samhita")
        precondition(lookup.total == 3 && lookup.matched == 2)
        let mighty = WordMeaning(text: "सुभ्वः", roman: "subhvaḥ", meaning: "mighty ones")
        let vedic = Glossary(sanskrit: ["सुभ्वः": [mighty]], awadhi: [:])
        let thisWord = WordMeaning(text: "इदं", roman: "idaṃ", meaning: "this")
        let nasal = Glossary(sanskrit: ["इदं": [thisWord]], awadhi: [:])
            .lookup("इदꣳ इदꣷ इद३ꣳ", book: "shukla-yajurveda-samhita")
        precondition(nasal.total == 3 && nasal.matched == 3)
        let accented = vedic.lookup("सु॒भ्व१॒॑ः क्वे॒३॒॑दानीं॒ अ१ब ॥३॥", book: "rigveda-samhita")
        precondition(accented.total == 4 && accented.matched == 1 && accented.words.first?.text == "सुभ्वः")
        precondition(lookup.words.map(\.meaning) == ["Agni", "I praise", "Agni", "I praise"])
        precondition(glossary.lookup("अग्निमीळे", book: "ramcharitmanas").words.isEmpty)
        let annotated = Verse(id: "1.1", text: "अग्निमीळे", roman: "agnimīḷe",
                              meaning: nil, explanation: nil, words: [[fire, praise]])
        let specific = glossary.lookup(annotated, book: "ramcharitmanas")
        precondition(specific.matched == 1 && specific.total == 1)
        precondition(specific.words.map(\.meaning) == ["Agni", "I praise"])
        let plain = Verse(id: "1.2", text: "अग्निमीळे अन्य", roman: "agnimīḷe anya",
                          meaning: nil, explanation: nil, words: nil)
        let fallback = glossary.lookup(plain, book: "rigveda-samhita")
        precondition(fallback.matched == 1 && fallback.total == 2)
        let a = Chapter(title: "I", hash: "a", count: 2, translated: 1)
        let b = Chapter(title: "II", hash: "b", count: 1, translated: 0)
        let first = Book(slug: "one", name: "One", original: "", aliases: "", chapters: [a,b])
        let second = Book(slug: "two", name: "Two", original: "", aliases: "", chapters: [b])
        let changed = Book(slug: "one", name: "One", original: "", aliases: "", chapters: [a,a])
        let beginning = Position(), middle = Position(verse: 1), end = Position(chapter: 1)
        var p = Preferences()
        precondition(Preferences.reminderGroups.flatMap { $0 } == Array(Preferences.reminderMinutes))
        for minutes in Preferences.reminderMinutes {
            p.interval = minutes
            precondition(p.reminderShortcuts.filter { $0 == minutes }.count == 1)
            precondition(p.reminderShortcuts.allSatisfy { Preferences.reminderMinutes.contains($0) })
        }
        p.interval = 30
        p.set(beginning, in: first)
        precondition(p.changes(from: p, in: first, at: beginning) == nil)
        precondition(p.changes(from: p, in: first, at: beginning, restart: true) == nil)
        for toggle in [\Preferences.showWords, \.english, \.notes, \.roman, \.repeatBook, \.quiet, \.paused] {
            var draft = p
            draft[keyPath: toggle].toggle()
            let changes = draft.changes(from: p, in: first, at: beginning)
            precondition(changes?[keyPath: toggle] == draft[keyPath: toggle])
            draft[keyPath: toggle].toggle()
            precondition(draft.changes(from: p, in: first, at: beginning) == nil)
        }
        var edited = p
        precondition(edited.changes(from: p, in: first, at: middle)?.resume(first) == middle)
        edited.interval += 1
        precondition(edited.changes(from: p, in: first, at: beginning)?.interval == 31)
        precondition(edited.changes(from: p, in: first, at: Position(verse: -1)) == nil)
        edited.quiet = true
        edited.until = edited.from
        precondition(edited.changes(from: p, in: first, at: beginning) == nil)
        edited = p
        edited.selected = second.slug
        precondition(edited.changes(from: p, in: second, at: beginning)?.selected == second.slug)
        precondition(first.previous(beginning) == nil && first.previous(end) == middle)
        precondition(p.advance(beginning, in: first) == middle)
        precondition(p.advance(middle, in: first) == end)
        precondition(p.advance(beginning, in: first) == end && p.resume(first) == end)
        // Going back twice changes the bookmark, including across a chapter boundary.
        // Snooze or a restart keeps that place. Done or close advances just one.
        precondition(p.moveBack(in: first) == middle && p.resume(first) == middle)
        precondition(p.bookmarks[first.slug]?.hash == a.hash)
        precondition(p.moveBack(in: first) == beginning)
        precondition(p.moveBack(in: first) == nil)
        p = try JSONDecoder().decode(Preferences.self, from: JSONEncoder().encode(p))
        precondition(p.resume(first) == beginning)
        precondition(p.advance(beginning, in: first) == middle && p.resume(first) == middle)
        precondition(p.advance(middle, in: first) == end)
        p.set(beginning, in: second)
        p = try JSONDecoder().decode(Preferences.self, from: JSONEncoder().encode(p))
        precondition(p.showWords)
        p.showWords = false
        p = try JSONDecoder().decode(Preferences.self, from: JSONEncoder().encode(p))
        precondition(!p.showWords)
        precondition(p.resume(first) == end && p.resume(second) == beginning)
        precondition(p.resume(changed) == nil)
        var stale = p
        stale.selected = first.slug
        precondition(stale.changes(from: stale, in: changed, at: beginning) == nil)
        precondition(stale.changes(from: stale, in: changed, at: beginning, restart: true)?.resume(changed) == beginning)
        precondition(p.advance(end, in: first) == beginning)
        p.repeatBook = false
        precondition(p.advance(beginning, in: second) == nil && p.bookmarks["two"]?.finished == true)
        precondition(p.changes(from: p, in: second, at: beginning) == nil)
        precondition(p.changes(from: p, in: second, at: beginning, restart: true)?.bookmarks["two"]?.finished == false)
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
        print("Panel geometry, word meanings, settings, navigation, bookmarks, quiet hours and countdown passed.")
    }
}
