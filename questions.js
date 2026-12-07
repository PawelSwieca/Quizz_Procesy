const questionGroups = [
    {
        name: "Systemy kontroli wersji i Git",
        questions: [
            {
                question: "Do czego służy system kontroli wersji?",
                options: [
                    "Do śledzenia zmian, przywracania wcześniejszych wersji i wspierania pracy zespołu",
                    "Wyłącznie do kompilowania projektu",
                    "Do automatycznego projektowania interfejsu użytkownika",
                    "Do zastępowania testów oprogramowania"
                ],
                correct: 0
            },
            {
                question: "Gdzie przechowuje dane i historię lokalny system kontroli wersji?",
                options: [
                    "Wyłącznie na centralnym serwerze",
                    "Na jednym komputerze użytkownika",
                    "Na wszystkich komputerach w sieci bez kopii lokalnych",
                    "Tylko w katalogu tymczasowym"
                ],
                correct: 1
            },
            {
                question: "Jakie jest główne ryzyko lokalnego systemu kontroli wersji opisane w notatce?",
                options: [
                    "Nie można zapisywać kolejnych wersji",
                    "Awaria komputera lub dysku może spowodować utratę projektu i historii",
                    "Każdy commit wymaga połączenia z Internetem",
                    "Nie da się pracować z plikami tekstowymi"
                ],
                correct: 1
            },
            {
                question: "Czym charakteryzuje się system scentralizowany?",
                options: [
                    "Każdy użytkownik ma pełną historię repozytorium i może pracować offline",
                    "Pełne pliki i historia są przechowywane na jednym centralnym serwerze",
                    "Nie przechowuje historii zmian",
                    "Każdy commit tworzy osobny serwer"
                ],
                correct: 1
            },
            {
                question: "Jaka jest istotna właściwość rozproszonego systemu kontroli wersji?",
                options: [
                    "Każdy klient pobiera kompletną kopię repozytorium wraz z historią",
                    "Historia istnieje wyłącznie na jednym serwerze",
                    "Nie można tworzyć commitów bez dostępu do sieci",
                    "Zmiany zapisuje tylko administrator"
                ],
                correct: 0
            },
            {
                question: "Dlaczego większość operacji w Git może być szybka i działać bez połączenia ze zdalnym serwerem?",
                options: [
                    "Git nie zapisuje historii projektu",
                    "Historia i większość potrzebnych danych są dostępne lokalnie",
                    "Git automatycznie pomija wszystkie zmiany",
                    "Każdy plik jest pobierany przy każdym poleceniu"
                ],
                correct: 1
            },
            {
                question: "Które polecenie inicjalizuje repozytorium Git w bieżącym katalogu?",
                options: [
                    "git start",
                    "git init",
                    "git create",
                    "git commit"
                ],
                correct: 1
            },
            {
                question: "Jakie trzy sekcje repozytorium Git wyróżnia notatka?",
                options: [
                    "Working Directory, Staging Area i katalog .git",
                    "Source, Build i Deploy",
                    "Local, Remote i Backup",
                    "Modified, Deleted i Renamed"
                ],
                correct: 0
            },
            {
                question: "Co zapisuje polecenie git commit?",
                options: [
                    "Wszystkie pliki z katalogu roboczego, niezależnie od ich stanu",
                    "Zmiany znajdujące się w poczekalni (Staging Area)",
                    "Wyłącznie pliki nieśledzone",
                    "Tylko opis commita, bez zmian"
                ],
                correct: 1
            },
            {
                question: "Jaki stan ma nowy plik, którego Git jeszcze nie śledzi?",
                options: [
                    "Committed",
                    "Modified",
                    "Staged",
                    "Untracked"
                ],
                correct: 3
            },
            {
                question: "Co pokazuje git status?",
                options: [
                    "Stan plików, w tym zmiany w poczekalni, zmiany poza nią i pliki nieśledzone",
                    "Wyłącznie pełną treść ostatniego commita",
                    "Listę wszystkich zdalnych serwerów w sieci",
                    "Raport z testów jednostkowych"
                ],
                correct: 0
            },
            {
                question: "Co oznacza symbol ?? w skróconym wyniku git status --short?",
                options: [
                    "Plik zmodyfikowany i zapisany w commicie",
                    "Plik nieśledzony",
                    "Plik usunięty ze zdalnego repozytorium",
                    "Konflikt rozwiązany"
                ],
                correct: 1
            },
            {
                question: "Do czego służy git add?",
                options: [
                    "Do dodania wybranych plików lub zmian do poczekalni",
                    "Do zatwierdzenia zmian jako commita",
                    "Do utworzenia zdalnego repozytorium",
                    "Do usunięcia historii repozytorium"
                ],
                correct: 0
            },
            {
                question: "Co może się stać, gdy po git add ponownie zmienimy ten sam plik?",
                options: [
                    "Git automatycznie zatwierdzi obie wersje",
                    "Wcześniejsza wersja pozostanie staged, a późniejsza zmiana będzie modified",
                    "Plik zostanie trwale usunięty",
                    "Repozytorium przestanie śledzić plik"
                ],
                correct: 1
            },
            {
                question: "Które polecenie pokazuje zmiany w katalogu roboczym względem poczekalni?",
                options: [
                    "git diff",
                    "git log",
                    "git diff --staged",
                    "git remote -v"
                ],
                correct: 0
            },
            {
                question: "Które polecenie pokazuje zmiany przygotowane do commita względem ostatniego commita?",
                options: [
                    "git status --short",
                    "git diff --staged",
                    "git checkout",
                    "git branch -vv"
                ],
                correct: 1
            },
            {
                question: "Czy git commit -a automatycznie dodaje nowe, nieśledzone pliki?",
                options: [
                    "Tak, dodaje wszystkie pliki w katalogu",
                    "Tak, ale tylko pliki tekstowe",
                    "Nie, obejmuje już śledzone pliki, ale nie nowe nieśledzone",
                    "Nie, polecenie zawsze wymaga wcześniejszego git push"
                ],
                correct: 2
            },
            {
                question: "Co robi git rm --cached plik.txt?",
                options: [
                    "Usuwa plik z dysku i z poczekalni",
                    "Usuwa plik ze śledzenia, pozostawiając go w katalogu roboczym",
                    "Przywraca plik z ostatniego commita",
                    "Przenosi plik do innej gałęzi"
                ],
                correct: 1
            },
            {
                question: "Co można znaleźć w domyślnym wyniku git log?",
                options: [
                    "Zapisane migawki, ich identyfikatory, autorów i komentarze",
                    "Wyłącznie pliki aktualnie zmodyfikowane",
                    "Listę zależności projektu",
                    "Tylko nierozwiązane konflikty"
                ],
                correct: 0
            },
            {
                question: "Czym różnią się git fetch i git pull?",
                options: [
                    "fetch pobiera zmiany bez scalania, a pull pobiera je i próbuje scalić z bieżącą wersją",
                    "fetch wysyła zmiany, a pull je usuwa",
                    "Oba zawsze tylko wysyłają lokalne commity",
                    "pull pobiera zmiany bez scalania, a fetch zawsze je scala"
                ],
                correct: 0
            },
            {
                question: "Co oznacza odrzucenie polecenia git push jako rejected?",
                options: [
                    "Na serwerze są wcześniejsze commity, których nie ma w lokalnej bazie",
                    "Lokalne repozytorium nie ma katalogu .git",
                    "Każdy plik został dodany do .gitignore",
                    "Git nie obsługuje gałęzi zdalnych"
                ],
                correct: 0
            },
            {
                question: "Czym jest gałąź (branch) w Git?",
                options: [
                    "Kopią pliku przechowywaną poza repozytorium",
                    "Przesuwalnym wskaźnikiem wskazującym ostatni commit danej serii zmian",
                    "Osobnym typem systemu kontroli wersji",
                    "Poleceniem do wysyłania zmian na serwer"
                ],
                correct: 1
            },
            {
                question: "Kiedy Git może zgłosić konflikt podczas merge?",
                options: [
                    "Gdy sprzeczne zmiany dotyczą tego samego fragmentu pliku na obu gałęziach",
                    "Gdy gałąź nie zawiera żadnych plików",
                    "Za każdym razem, gdy wykonuje się git status",
                    "Gdy do repozytorium dodano plik .gitignore"
                ],
                correct: 0
            },
            {
                question: "Jaka jest podstawowa różnica między merge a rebase?",
                options: [
                    "Merge integruje historie gałęzi, a rebase odtwarza commity jednej gałęzi na bazie drugiej, tworząc liniową historię",
                    "Merge usuwa commity, a rebase je wysyła na serwer",
                    "Merge działa wyłącznie lokalnie, a rebase wyłącznie zdalnie",
                    "Oba polecenia zawsze tworzą identyczną historię"
                ],
                correct: 0
            },
            {
                question: "Dlaczego nie należy wykonywać rebase na opublikowanych rewizjach?",
                options: [
                    "Rebase zmienia identyfikatory i historię commitów, utrudniając współpracę osobom, które je pobrały",
                    "Rebase usuwa zdalne repozytorium",
                    "Opublikowane rewizje nie mogą zawierać plików tekstowych",
                    "Rebase wyłącza kontrolę wersji"
                ],
                correct: 0
            },
            {
                question: "Jaki jest skutek git reset --soft HEAD~2?",
                options: [
                    "Przesuwa HEAD o dwa commity, pozostawiając zmiany w poczekalni",
                    "Usuwa wszystkie zmiany z poczekalni i katalogu roboczego",
                    "Usuwa zdalną gałąź",
                    "Przywraca zmiany do zdalnego repozytorium"
                ],
                correct: 0
            },
            {
                question: "Czym ryzykuje użycie git reset --hard?",
                options: [
                    "Utratą zmian z poczekalni i katalogu roboczego",
                    "Automatycznym wysłaniem zmian na serwer",
                    "Zmianą typu repozytorium na scentralizowane",
                    "Utworzeniem konfliktu w każdym pliku"
                ],
                correct: 0
            },
            {
                question: "Do czego służy plik .gitignore?",
                options: [
                    "Do wskazywania plików i katalogów, które mają być ignorowane przez Git",
                    "Do zapisywania opisów commitów",
                    "Do przechowywania pełnej historii repozytorium",
                    "Do rozwiązywania konfliktów merge"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Zasady SOLID i dobre praktyki",
        questions: [
            {
                question: "Jaki jest ogólny cel zasad SOLID?",
                options: [
                    "Tworzenie kodu łatwiejszego w utrzymaniu i zrozumieniu",
                    "Zastąpienie wszystkich testów automatycznych",
                    "Maksymalne zwiększenie liczby klas",
                    "Unikanie używania interfejsów"
                ],
                correct: 0
            },
            {
                question: "Co postuluje zasada SRP?",
                options: [
                    "Klasa powinna mieć jedną odpowiedzialność",
                    "Każda klasa powinna znać wszystkie pozostałe klasy",
                    "Każda metoda musi być statyczna",
                    "Kod powinien być zamknięty na testowanie"
                ],
                correct: 0
            },
            {
                question: "Jaki podział odpowiedzialności ilustruje przykład SRP z artykułem?",
                options: [
                    "Artykuł przechowuje i zarządza danymi, a osobna klasa zajmuje się jego wypisywaniem",
                    "Artykuł sam przechowuje dane, drukuje je i zarządza bazą danych",
                    "Wypisywacz przechowuje wszystkie dane zamiast artykułu",
                    "Każdy artykuł musi mieć własny system kontroli wersji"
                ],
                correct: 0
            },
            {
                question: "Co oznacza OCP?",
                options: [
                    "Klasa powinna być otwarta na rozszerzenie i zamknięta na modyfikację",
                    "Klasa powinna być otwarta na każdą modyfikację i zamknięta na rozszerzenie",
                    "Każdy obiekt powinien być tworzony bez konstruktora",
                    "Każda zmiana wymaga przepisania całego modułu"
                ],
                correct: 0
            },
            {
                question: "Jak zgodnie z OCP można dodawać nowe warianty zachowania?",
                options: [
                    "Przez rozszerzenie architektury, np. podklasę lub interfejs, bez zmieniania dobrze działającego kodu",
                    "Przez dopisywanie kolejnych warunków do każdej istniejącej klasy",
                    "Przez usuwanie istniejących implementacji",
                    "Wyłącznie przez kopiowanie całego projektu"
                ],
                correct: 0
            },
            {
                question: "Co wymaga zasada LSP?",
                options: [
                    "Obiekt podklasy powinien móc zastąpić obiekt klasy bazowej bez zakłócenia działania programu",
                    "Każda podklasa musi dodawać nowe pola",
                    "Klasa bazowa powinna znać wszystkie swoje podklasy",
                    "Podklasa powinna odrzucać metody klasy bazowej"
                ],
                correct: 0
            },
            {
                question: "Dlaczego klasa implementująca interfejs nie powinna rzucać błędu dla metody, której zachowania klient słusznie oczekuje?",
                options: [
                    "Może naruszyć LSP, ponieważ nie zapewnia oczekiwanego zachowania typu",
                    "Powoduje, że wszystkie metody stają się statyczne",
                    "Jest wymagane przez SRP",
                    "Automatycznie usuwa obiekt z repozytorium"
                ],
                correct: 0
            },
            {
                question: "Co postuluje ISP?",
                options: [
                    "Duże, ogólne interfejsy należy dzielić na mniejsze i wyspecjalizowane",
                    "Każda klasa musi implementować wszystkie dostępne interfejsy",
                    "Interfejs powinien zawierać jak najwięcej niezwiązanych metod",
                    "Interfejsy należy zastępować komentarzami"
                ],
                correct: 0
            },
            {
                question: "Jaki problem ogranicza ISP?",
                options: [
                    "Zmuszanie klasy do implementowania metod, których nie potrzebuje",
                    "Tworzenie zbyt małej liczby testów",
                    "Dodawanie plików do poczekalni",
                    "Wykonywanie refaktoryzacji"
                ],
                correct: 0
            },
            {
                question: "Co postuluje DIP?",
                options: [
                    "Moduły wysokiego i niskiego poziomu powinny zależeć od abstrakcji, a nie bezpośrednio od siebie",
                    "Moduły wysokiego poziomu powinny tworzyć wszystkie szczegóły przez operator new",
                    "Abstrakcje powinny zależeć od szczegółów implementacyjnych",
                    "Zależności należy przechowywać wyłącznie w zmiennych globalnych"
                ],
                correct: 0
            },
            {
                question: "Jak w przykładzie DIP zmniejszono zależność klasy Komputer od konkretnych elementów?",
                options: [
                    "Zdefiniowano abstrakcje i przekazano implementacje do konstruktora",
                    "Usunięto wszystkie interfejsy i wpisano klasy konkretnie do metod",
                    "Utworzono globalny obiekt współdzielony",
                    "Zastąpiono konstruktor metodą statyczną"
                ],
                correct: 0
            },
            {
                question: "Co oznacza zasada DRY?",
                options: [
                    "Należy unikać niepotrzebnego powtarzania czynności i wiedzy",
                    "Każdy fragment kodu należy powielić w kilku klasach",
                    "Należy unikać tworzenia funkcji",
                    "Wszystkie dane powinny być przechowywane w jednym pliku"
                ],
                correct: 0
            },
            {
                question: "Które działanie jest zgodne z DRY?",
                options: [
                    "Wydzielenie powtarzalnego kodu do funkcji lub użycie nazwanej stałej",
                    "Ręczne poprawianie tej samej wartości w wielu miejscach",
                    "Kopiowanie tej samej logiki do każdej klasy",
                    "Usunięcie wszystkich nazw zmiennych"
                ],
                correct: 0
            },
            {
                question: "Co zaleca KISS?",
                options: [
                    "Wybierać proste rozwiązanie, jeśli spełnia wymagania, i unikać zbędnej złożoności",
                    "Zawsze wybierać najbardziej złożony algorytm",
                    "Rezygnować z testowania prostych funkcji",
                    "Umieszczać całą logikę w jednej metodzie"
                ],
                correct: 0
            },
            {
                question: "Co oznacza YAGNI?",
                options: [
                    "Nie należy tworzyć funkcjonalności na przyszłość, dopóki nie wiadomo, że jest potrzebna",
                    "Należy zawsze implementować wszystkie możliwe przyszłe warianty",
                    "Każdy projekt powinien zaczynać się od optymalizacji",
                    "Każdy moduł powinien mieć wiele abstrakcyjnych warstw"
                ],
                correct: 0
            },
            {
                question: "Jak należy rozumieć brzytwę Ockhama w kontekście wyjaśniania zjawisk?",
                options: [
                    "Spośród wyjaśnień zgodnych z obserwacjami zwykle wybiera się to, które opiera się na mniejszej liczbie założeń",
                    "Najprostsze wyjaśnienie musi być zawsze prawdziwe",
                    "Każdy problem wymaga wielu niezależnych hipotez",
                    "Złożoność rozwiązania gwarantuje jego poprawność"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Refaktoryzacja i czysty kod",
        questions: [
            {
                question: "Czym jest refaktoryzacja?",
                options: [
                    "Zmianą struktury i czytelności kodu bez zmiany jego zewnętrznej funkcjonalności",
                    "Dodaniem nowych funkcji widocznych dla użytkownika",
                    "Usunięciem wszystkich testów z projektu",
                    "Zastąpieniem kodu produkcyjnego dokumentacją"
                ],
                correct: 0
            },
            {
                question: "Która sytuacja może być sygnałem, że warto refaktoryzować kod?",
                options: [
                    "Występują bardzo duże klasy, długie metody lub powtarzający się kod",
                    "Każda metoda ma jedną odpowiedzialność",
                    "Testy są niezależne i szybkie",
                    "Kod jest zgodny z przyjętymi konwencjami"
                ],
                correct: 0
            },
            {
                question: "Jak należy postępować z nieaktualnym komentarzem?",
                options: [
                    "Zaktualizować go albo usunąć, aby nie wprowadzał w błąd",
                    "Zostawić go, bo komentarzy nie należy zmieniać",
                    "Skopiować go do każdego pliku",
                    "Zakomentować dodatkowo cały plik"
                ],
                correct: 0
            },
            {
                question: "Czego powinien unikać komentarz?",
                options: [
                    "Opisywania dokładnie tego, co już jasno wynika z czytelnego kodu",
                    "Wyjaśniania przyczyny nietypowej decyzji",
                    "Przekazywania istotnej informacji technicznej",
                    "Informowania o kontekście projektu"
                ],
                correct: 0
            },
            {
                question: "Dlaczego nie należy pozostawiać zakomentowanego starego kodu?",
                options: [
                    "Szybko się dezaktualizuje i utrudnia czytanie aktualnego kodu",
                    "Zawsze automatycznie zmienia wynik programu",
                    "Uniemożliwia uruchomienie systemu kontroli wersji",
                    "Powoduje, że wszystkie testy są pomijane"
                ],
                correct: 0
            },
            {
                question: "Co może oznaczać argument typu boolean w funkcji, np. drukuj(artykul, true)?",
                options: [
                    "Funkcja może wykonywać różne czynności zależnie od wartości argumentu, więc warto rozważyć osobne funkcje",
                    "Funkcja nie ma żadnych argumentów",
                    "Funkcja zawsze wykonuje tylko jedną operację",
                    "Wartość boolean jest równoważna nazwanej stałej"
                ],
                correct: 0
            },
            {
                question: "Dlaczego nadmierna liczba argumentów funkcji jest niekorzystna?",
                options: [
                    "Utrudnia zrozumienie, testowanie i prawidłowe wywołanie funkcji",
                    "Uniemożliwia używanie zmiennych lokalnych",
                    "Zawsze powoduje błąd kompilacji",
                    "Automatycznie tworzy martwy kod"
                ],
                correct: 0
            },
            {
                question: "Jaka jest zalecana rola wyniku funkcji zamiast argumentu wyjściowego?",
                options: [
                    "Zwykle funkcja powinna zwracać wynik jako swoją wartość",
                    "Funkcja powinna zapisywać wynik w dowolnej zmiennej globalnej",
                    "Wynik powinien być przekazywany przez komentarz",
                    "Funkcja nie powinna zwracać żadnej wartości"
                ],
                correct: 0
            },
            {
                question: "Czym jest martwa funkcja?",
                options: [
                    "Definicją, do której nie ma żadnego wywołania",
                    "Funkcją, która zwraca wartość logiczną",
                    "Funkcją testowaną automatycznie",
                    "Funkcją, która zawiera jeden argument"
                ],
                correct: 0
            },
            {
                question: "Co powinno być główną zasadą budowy funkcji według notatki?",
                options: [
                    "Funkcja powinna wykonywać jedną logiczną operację i składać się z jasnych części",
                    "Funkcja powinna łączyć jak najwięcej niezależnych zadań",
                    "Funkcja powinna mieć jak najwięcej argumentów",
                    "Funkcja powinna ukrywać wszystkie warunki brzegowe"
                ],
                correct: 0
            },
            {
                question: "Jak należy traktować martwy kod, taki jak nieosiągalna gałąź lub nieużywany import?",
                options: [
                    "Usunąć go, ponieważ utrudnia analizę i może się dezaktualizować",
                    "Zostawić go jako dokumentację zamiast komentarzy",
                    "Powielić go w innych modułach",
                    "Przenieść go do pliku konfiguracyjnego"
                ],
                correct: 0
            },
            {
                question: "Jakie przypadki warto uwzględniać podczas testowania warunków granicznych?",
                options: [
                    "Zero, pustą wartość, pierwszy i ostatni element oraz maksymalną dopuszczalną wartość",
                    "Wyłącznie typowe wartości ze środka zakresu",
                    "Tylko wartości wygenerowane automatycznie",
                    "Wyłącznie poprawne przypadki bez granic"
                ],
                correct: 0
            },
            {
                question: "Dlaczego warto stosować nazwane stałe zamiast surowych liczb w kodzie?",
                options: [
                    "Nazwa wyjaśnia znaczenie wartości i pozwala zmieniać ją w jednym miejscu",
                    "Stałe automatycznie tworzą testy",
                    "Surowe liczby są nieczytelne dla kompilatora",
                    "Stałe eliminują potrzebę obsługi warunków"
                ],
                correct: 0
            },
            {
                question: "Co zaleca notatka w przypadku rozbudowanego łańcucha if-else lub switch-case?",
                options: [
                    "Rozważyć polimorfizm i odpowiednie metody w klasach pochodnych",
                    "Zamienić wszystkie warunki na komentarze",
                    "Przenieść wszystkie przypadki do jednej globalnej zmiennej",
                    "Usunąć obsługę wariantów"
                ],
                correct: 0
            },
            {
                question: "Jak można zwiększyć czytelność złożonego warunku?",
                options: [
                    "Przenieść go do funkcji, której nazwa opisuje znaczenie decyzji",
                    "Zastąpić go nieopisaną liczbą",
                    "Powtórzyć go w wielu miejscach",
                    "Ukryć go w komentarzu"
                ],
                correct: 0
            },
            {
                question: "Czego należy unikać, umieszczając dane konfiguracyjne?",
                options: [
                    "Ukrywania wartości domyślnych i stałych konfiguracyjnych w funkcjach niskiego poziomu",
                    "Przekazywania konfiguracji z warstwy wyższego poziomu",
                    "Używania nazw opisujących konfigurację",
                    "Trzymania konfiguracji na wysokim poziomie abstrakcji"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "TDD i testy jednostkowe",
        questions: [
            {
                question: "Co sprawdza test jednostkowy?",
                options: [
                    "Poprawność działania pojedynczego elementu programu, np. metody lub małego komponentu",
                    "Wyłącznie wygląd całej aplikacji",
                    "Tylko komunikację z użytkownikiem końcowym",
                    "Zgodność dokumentacji z wymaganiami prawnymi"
                ],
                correct: 0
            },
            {
                question: "Jaka jest właściwa kolejność cyklu TDD?",
                options: [
                    "Red, Green, Refactor",
                    "Green, Deploy, Red",
                    "Refactor, Merge, Build",
                    "Test, Commit, Ignore"
                ],
                correct: 0
            },
            {
                question: "Co oznacza etap Red w cyklu TDD?",
                options: [
                    "Test nie przechodzi, ponieważ wymagana funkcjonalność nie jest jeszcze zaimplementowana",
                    "Kod produkcyjny został już wdrożony",
                    "Test został usunięty",
                    "Wszystkie testy są pomijane"
                ],
                correct: 0
            },
            {
                question: "Ile kodu produkcyjnego należy napisać na etapie Green?",
                options: [
                    "Tylko tyle, ile potrzeba, aby bieżący test przeszedł",
                    "Cały moduł i wszystkie przyszłe funkcje",
                    "Wyłącznie kod służący do konfiguracji środowiska",
                    "Żadnego kodu, nawet jeśli test nie przechodzi"
                ],
                correct: 0
            },
            {
                question: "Co dzieje się podczas etapu Refactor w TDD?",
                options: [
                    "Porządkuje się kod bez zmiany jego funkcjonalności",
                    "Dodaje się funkcjonalność bez testowania",
                    "Usuwa się wszystkie wcześniejsze testy",
                    "Zmienia się wymagania użytkownika"
                ],
                correct: 0
            },
            {
                question: "Kiedy według TDD należy napisać test jednostkowy?",
                options: [
                    "Przed kodem produkcyjnym realizującym daną funkcjonalność",
                    "Dopiero po wdrożeniu aplikacji",
                    "Wyłącznie wtedy, gdy pojawi się błąd na produkcji",
                    "Po usunięciu implementacji"
                ],
                correct: 0
            },
            {
                question: "Co oznacza litera F w zasadzie F.I.R.S.T.?",
                options: [
                    "Fast — testy powinny być szybkie",
                    "Flexible — testy powinny zmieniać wynik",
                    "Final — testy wykonuje się tylko na końcu",
                    "Full — każdy test musi obejmować cały system"
                ],
                correct: 0
            },
            {
                question: "Jaka jest korzyść z niezależnych testów?",
                options: [
                    "Można je uruchamiać osobno i w dowolnej kolejności bez kaskady zależnych awarii",
                    "Nie trzeba w nich sprawdzać wyników",
                    "Wszystkie testy współdzielą wymagany stan",
                    "Wynik jednego testu ustala wynik pozostałych"
                ],
                correct: 0
            },
            {
                question: "Co oznacza Repeatable w F.I.R.S.T.?",
                options: [
                    "Test powinien dawać ten sam wynik w różnych środowiskach",
                    "Test powinien być wykonywany tylko raz",
                    "Test powinien wymagać konkretnego komputera autora",
                    "Test powinien zależeć od kolejności pozostałych testów"
                ],
                correct: 0
            },
            {
                question: "Co powinna zapewniać właściwość Self-validating?",
                options: [
                    "Jednoznaczny wynik pass albo fail bez ręcznej analizy",
                    "Konieczność porównywania logów ręcznie",
                    "Automatyczne poprawianie kodu produkcyjnego",
                    "Uruchomienie testu tylko przez autora"
                ],
                correct: 0
            },
            {
                question: "Jaka jest rola asercji w teście?",
                options: [
                    "Porównuje wartość oczekiwaną z uzyskaną lub sprawdza inne założenie testu",
                    "Określa, czy test ma być uruchomiony w danym środowisku",
                    "Zapisuje commit w repozytorium",
                    "Zastępuje testowane wywołanie"
                ],
                correct: 0
            },
            {
                question: "Czym różni się asumpcja od asercji?",
                options: [
                    "Asercja sprawdza poprawność działania, a asumpcja warunek, czy test powinien zostać wykonany",
                    "Asercja pomija test, a asumpcja zawsze go oblewa",
                    "Asumpcja sprawdza wyłącznie wartość zwracaną metody",
                    "Nie ma między nimi różnicy"
                ],
                correct: 0
            },
            {
                question: "Co zwykle oznacza niespełnienie asumpcji w JUnit?",
                options: [
                    "Test zostaje pominięty, a nie uznany za zwykłą porażkę",
                    "Cała klasa testowa zostaje usunięta",
                    "Test zawsze przechodzi",
                    "Kod produkcyjny jest automatycznie poprawiany"
                ],
                correct: 0
            },
            {
                question: "Do czego służy adnotacja @BeforeEach?",
                options: [
                    "Oznacza metodę uruchamianą przed każdą metodą testową",
                    "Oznacza metodę uruchamianą raz po wszystkich testach",
                    "Oznacza test parametryzowany",
                    "Pomija test, gdy warunek środowiskowy nie jest spełniony"
                ],
                correct: 0
            },
            {
                question: "Kiedy wykonywana jest metoda oznaczona @BeforeAll?",
                options: [
                    "Raz przed wszystkimi testami danej klasy",
                    "Przed każdą asercją",
                    "Po każdej metodzie testowej",
                    "Wyłącznie po nieudanym teście"
                ],
                correct: 0
            },
            {
                question: "Do czego służy test sparametryzowany?",
                options: [
                    "Do wielokrotnego uruchomienia tej samej metody testowej z różnymi wartościami",
                    "Do sprawdzania wielu aplikacji jednocześnie",
                    "Do uruchamiania testu tylko dla jednej wartości",
                    "Do zastępowania asercji konfiguracją"
                ],
                correct: 0
            },
            {
                question: "Dlaczego testy powinny uwzględniać przypadki brzegowe?",
                options: [
                    "Wiele błędów pojawia się przy zerze, pustych wartościach, granicach zakresu i podobnych sytuacjach",
                    "Przypadki brzegowe są zawsze jedynymi poprawnymi danymi",
                    "Dzięki nim nie trzeba testować typowych danych",
                    "Służą wyłącznie do sprawdzania wyglądu interfejsu"
                ],
                correct: 0
            },
            {
                question: "Co pokazuje narzędzie do kontroli pokrycia kodu?",
                options: [
                    "Fragmenty kodu wykonane i niewykonane przez testy",
                    "Czy wszystkie wymagania użytkowników są poprawne",
                    "Czy każdy commit został wysłany na serwer",
                    "Czy projekt nie zawiera żadnych błędów"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Testy integracyjne i funkcjonalne",
        questions: [
            {
                question: "Jaki problem wykrywa test integracyjny?",
                options: [
                    "Defekty współpracy modułów, komunikacji, interfejsów lub konfiguracji",
                    "Wyłącznie błąd w pojedynczej instrukcji metody",
                    "Tylko problemy z czytelnością komentarzy",
                    "Wyłącznie niezadowolenie użytkownika z koloru przycisku"
                ],
                correct: 0
            },
            {
                question: "Czym różni się test integracyjny od jednostkowego?",
                options: [
                    "Integracyjny sprawdza współpracę modułów, a jednostkowy pojedynczy element",
                    "Integracyjny sprawdza tylko pojedynczą metodę, a jednostkowy cały system",
                    "Nie ma między nimi różnicy",
                    "Jednostkowy zawsze wymaga działającego serwera WWW"
                ],
                correct: 0
            },
            {
                question: "Na czym polega podejście Top-Down do integracji?",
                options: [
                    "Testowanie rozpoczyna się od modułów najwyższego poziomu i przechodzi w dół",
                    "Testowanie rozpoczyna się od bazy danych i przechodzi ku górze",
                    "Wszystkie moduły łączy się naraz",
                    "Testuje się wyłącznie interfejs użytkownika"
                ],
                correct: 0
            },
            {
                question: "Czym jest stub w testowaniu Top-Down?",
                options: [
                    "Prostą implementacją udającą moduł niższego poziomu, który jeszcze nie jest gotowy",
                    "Raportem z końcowego wdrożenia",
                    "Poleceniem do scalania gałęzi",
                    "Testem mierzącym pokrycie kodu"
                ],
                correct: 0
            },
            {
                question: "Na czym polega podejście Bottom-Up?",
                options: [
                    "Rozpoczyna się od najniższych komponentów i stopniowo łączy je z wyższymi warstwami",
                    "Rozpoczyna się od całego systemu bez testowania komponentów",
                    "Testuje się tylko wymagania biznesowe",
                    "Najpierw testuje się wyłącznie interfejs użytkownika"
                ],
                correct: 0
            },
            {
                question: "Jakie jest główne ryzyko podejścia Big-Bang?",
                options: [
                    "Błędy ujawniają się późno i trudniej ustalić ich przyczynę",
                    "Nie można przetestować naturalnego przepływu całego systemu",
                    "Wymaga użycia stubów w każdym module",
                    "Nie pozwala połączyć więcej niż dwóch modułów"
                ],
                correct: 0
            },
            {
                question: "Dlaczego notatka zaleca zwykle integrację inkrementalną zamiast Big-Bang?",
                options: [
                    "Umożliwia wcześniejsze wykrywanie usterek i łatwiejsze wskazanie ich miejsca",
                    "Eliminuje całkowicie potrzebę testowania",
                    "Zawsze wymaga mniej modułów",
                    "Zastępuje wszystkie testy jednostkowe"
                ],
                correct: 0
            },
            {
                question: "Co sprawdzają testy funkcjonalne?",
                options: [
                    "Zgodność systemu lub jego fragmentu ze zdefiniowanymi wymaganiami funkcjonalnymi",
                    "Wyłącznie wewnętrzne nazwy zmiennych",
                    "Tylko szybkość kompilacji",
                    "Wyłącznie sposób zapisu commitów"
                ],
                correct: 0
            },
            {
                question: "Co charakteryzuje test czarnoskrzynkowy?",
                options: [
                    "Tester zna wejścia i oczekiwane wyniki, ale nie musi znać implementacji",
                    "Tester musi znać wszystkie klasy i instrukcje programu",
                    "Test sprawdza tylko kod źródłowy bez uruchamiania",
                    "Test polega na ręcznej zmianie implementacji"
                ],
                correct: 0
            },
            {
                question: "Na czym koncentruje się test białoskrzynkowy?",
                options: [
                    "Na strukturze systemu, gałęziach kodu, metodach i przepływie wykonania",
                    "Wyłącznie na specyfikacji bez znajomości kodu",
                    "Na wyglądzie raportu z testów",
                    "Na komunikacji użytkownika z zespołem"
                ],
                correct: 0
            },
            {
                question: "Jaka jest podstawowa kolejność przygotowania testu funkcjonalnego?",
                options: [
                    "Zidentyfikować funkcję, przygotować wejścia, określić wynik, wykonać test i porównać rezultat",
                    "Najpierw zmienić kod, potem usunąć wymagania i pominąć wynik",
                    "Zbudować artefakt, wysłać go na produkcję i dopiero wtedy określić dane",
                    "Napisać komentarz i uznać test za zakończony"
                ],
                correct: 0
            },
            {
                question: "Co umożliwia MockMvc w przykładowych testach Spring MVC z notatki?",
                options: [
                    "Testowanie warstwy webowej bez pełnego uruchamiania zewnętrznego serwera WWW",
                    "Automatyczne tworzenie repozytorium Git",
                    "Zastąpienie wszystkich testów jednostkowych",
                    "Wysłanie aplikacji bezpośrednio na produkcję"
                ],
                correct: 0
            },
            {
                question: "Co sprawdza asercja andExpect(view().name(\"index\")) w przykładzie?",
                options: [
                    "Czy żądanie zwróciło widok o nazwie index",
                    "Czy odpowiedź ma kod HTTP 500",
                    "Czy aplikacja zapisała commit",
                    "Czy test został pominięty przez asumpcję"
                ],
                correct: 0
            },
            {
                question: "Co oznacza status HTTP 200 OK w przykładzie testu endpointu?",
                options: [
                    "Żądanie zostało poprawnie obsłużone",
                    "Plik nie jest śledzony przez Git",
                    "Test nie został uruchomiony",
                    "Wystąpił konflikt integracji"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Testy dymne, regresji i użyteczności",
        questions: [
            {
                question: "Jaki jest cel testu dymnego?",
                options: [
                    "Szybko sprawdzić podstawowe funkcje i ocenić, czy warto dalej testować wersję",
                    "Szczegółowo sprawdzić każdy warunek w całym systemie",
                    "Zastąpić testy integracyjne i jednostkowe",
                    "Ocenić wyłącznie wygląd dokumentacji"
                ],
                correct: 0
            },
            {
                question: "Który zestaw czynności pasuje do przykładowego testu dymnego aplikacji sklepowej?",
                options: [
                    "Otworzyć stronę, zalogować się, otworzyć produkt, dodać go do koszyka i otworzyć koszyk",
                    "Sprawdzić wyłącznie jedną prywatną metodę",
                    "Przeanalizować historię wszystkich commitów",
                    "Przepisać konfigurację aplikacji"
                ],
                correct: 0
            },
            {
                question: "Czym różni się test racjonalności od testu dymnego?",
                options: [
                    "Racjonalności sprawdza konkretną funkcję lub poprawkę, a dymny szerszy zestaw podstawowych funkcji",
                    "Racjonalności zawsze sprawdza cały system, a dymny tylko jedną linijkę",
                    "Test dymny wykonuje się wyłącznie po poprawce",
                    "Nie ma między nimi żadnej różnicy"
                ],
                correct: 0
            },
            {
                question: "Kiedy zwykle wykonuje się test racjonalności?",
                options: [
                    "Po zmianie lub naprawie, aby sprawdzić, czy konkretna poprawka działa sensownie",
                    "Wyłącznie przed napisaniem pierwszego testu jednostkowego",
                    "Zamiast wszystkich testów po każdym wdrożeniu",
                    "Tylko po zamknięciu całego projektu"
                ],
                correct: 0
            },
            {
                question: "Czym jest test regresji?",
                options: [
                    "Ponownym uruchomieniem testów po zmianie, aby sprawdzić, czy wcześniejsze działanie nie zostało zepsute",
                    "Testem uruchamianym tylko przed utworzeniem repozytorium",
                    "Testem służącym do zmiany wymagań",
                    "Testem sprawdzającym wyłącznie nowe funkcje"
                ],
                correct: 0
            },
            {
                question: "Po jakich zmianach warto wykonywać testy regresji?",
                options: [
                    "Po naprawie błędu, ulepszeniu, zmianie konfiguracji lub zmianie środowiska",
                    "Wyłącznie po zmianie komentarza",
                    "Tylko przed pierwszym commitem",
                    "Wyłącznie wtedy, gdy nie zmieniono systemu"
                ],
                correct: 0
            },
            {
                question: "Co jest zaletą ponownego testowania całej funkcjonalności w regresji?",
                options: [
                    "Daje największą pewność, ale jest najmniej ekonomiczne",
                    "Jest zawsze najszybsze i najtańsze",
                    "Sprawdza wyłącznie nową linię kodu",
                    "Nie wymaga żadnych przypadków testowych"
                ],
                correct: 0
            },
            {
                question: "Jak testy użyteczności oceniają oprogramowanie?",
                options: [
                    "Przez obserwację prawdziwych lub reprezentatywnych użytkowników podczas korzystania z produktu",
                    "Wyłącznie przez analizę liczby commitów",
                    "Przez sprawdzenie składni kodu bez udziału użytkowników",
                    "Przez pomiar wyłącznie czasu kompilacji"
                ],
                correct: 0
            },
            {
                question: "Co odróżnia inspekcję użyteczności od testów użyteczności?",
                options: [
                    "Inspekcję wykonują eksperci bez bezpośredniego angażowania użytkowników",
                    "Inspekcję zawsze wykonuje wyłącznie użytkownik końcowy",
                    "Testy użyteczności nie oceniają interfejsu",
                    "Nie ma między nimi różnicy"
                ],
                correct: 0
            },
            {
                question: "Która metoda została wymieniona jako sposób testowania użyteczności?",
                options: [
                    "Testy na korytarzu z udziałem przypadkowych użytkowników",
                    "Rebase historii gałęzi",
                    "Testowanie wyłącznie przez kompilator",
                    "Dodawanie plików do poczekalni"
                ],
                correct: 0
            },
            {
                question: "Co może zrobić zespół po wykryciu błędu w testach regresji?",
                options: [
                    "Dodać do zestawu regresji przypadek, który pokrywa ten defekt",
                    "Usunąć wszystkie testy tego modułu",
                    "Pominąć ponowne testowanie poprawki",
                    "Zastąpić testy dokumentacją"
                ],
                correct: 0
            },
            {
                question: "Jaki jest cel testu dymnego na poziomie funkcjonalnym?",
                options: [
                    "Sprawdzić wejścia i wyjścia podstawowego przepływu kompletnej aplikacji",
                    "Sprawdzić każdą ścieżkę wewnętrzną algorytmu",
                    "Zmierzyć wyłącznie pokrycie kodu",
                    "Zastąpić testy użyteczności"
                ],
                correct: 0
            }
        ]
    },
    {
        name: "Zapewnianie jakości i CI/CD",
        questions: [
            {
                question: "Czym jest zapewnianie jakości (QA)?",
                options: [
                    "Wieloetapowym, zapobiegawczym procesem obejmującym cały proces wytwarzania",
                    "Wyłącznie końcowym testem gotowego produktu",
                    "Zamiennikiem zarządzania zmianami",
                    "Jednym testem uruchamianym przez użytkownika"
                ],
                correct: 0
            },
            {
                question: "Czym kontrola jakości różni się od zapewniania jakości?",
                options: [
                    "Kontrola jakości jest częścią działań sprawdzających wynik, a QA obejmuje szerszy proces",
                    "Kontrola jakości obejmuje cały proces, a QA tylko jeden test",
                    "Kontrola jakości dotyczy wyłącznie kodowania",
                    "Nie ma między nimi żadnej różnicy"
                ],
                correct: 0
            },
            {
                question: "Który zestaw zawiera etapy zapewniania jakości wymienione w notatce?",
                options: [
                    "Zbieranie wymagań, projektowanie, kodowanie, zarządzanie zmianami i zamknięcie projektu",
                    "Kompilacja, publikacja, usunięcie repozytorium i archiwizacja",
                    "Logowanie, zakup, wysyłka i zwrot",
                    "Planowanie, rebase, merge i reset"
                ],
                correct: 0
            },
            {
                question: "Czym jest Continuous Integration (CI)?",
                options: [
                    "Praktyką regularnego i częstego integrowania zmian z głównym repozytorium",
                    "Ręcznym wdrażaniem każdej zmiany bez budowania",
                    "Procesem tworzenia wyłącznie testów funkcjonalnych",
                    "Jednorazowym połączeniem wszystkich modułów na końcu projektu"
                ],
                correct: 0
            },
            {
                question: "Co może uruchomić typowy proces CI po zmianie?",
                options: [
                    "Pobranie kodu, budowanie projektu, uruchomienie testów i wygenerowanie raportu",
                    "Wyłącznie ręczną edycję dokumentacji",
                    "Usunięcie lokalnej historii projektu",
                    "Automatyczne wyłączenie wszystkich testów"
                ],
                correct: 0
            },
            {
                question: "Jaka powinna być automatyzacja budowania w praktyce CI?",
                options: [
                    "Szybka, łatwa, możliwa do uruchomienia jedną komendą i zdarzeniem, np. commitem",
                    "Zależna od długiej, ręcznej listy kroków",
                    "Dostępna wyłącznie na komputerze autora",
                    "Oddzielona od repozytorium i testów"
                ],
                correct: 0
            },
            {
                question: "Dlaczego naprawa błędu w CI powinna mieć test, który potrafi go wywołać?",
                options: [
                    "Aby wykryć ponowne pojawienie się tego samego błędu",
                    "Aby uniknąć uruchamiania jakichkolwiek innych testów",
                    "Aby test zastąpił poprawkę w kodzie",
                    "Aby każda poprawka wymagała nowego repozytorium"
                ],
                correct: 0
            },
            {
                question: "Co dodaje Continuous Delivery do CI?",
                options: [
                    "Przygotowanie przetestowanego artefaktu gotowego do wdrożenia, które zwykle wymaga osobnej decyzji lub operacji",
                    "Automatyczne wdrożenie każdej zmiany na produkcję bez zatwierdzenia",
                    "Wyłącznie lokalne testy bez generowania artefaktu",
                    "Ręczne pobieranie plików przez użytkownika"
                ],
                correct: 0
            },
            {
                question: "Co charakteryzuje Continuous Deployment?",
                options: [
                    "Artefakt jest automatycznie wdrażany po przejściu procesu",
                    "Artefakt jest tylko gotowy do wdrożenia i zawsze czeka na ręczną decyzję",
                    "Zmiany nie są budowane ani testowane",
                    "Wdrożenie odbywa się przed integracją"
                ],
                correct: 0
            },
            {
                question: "Które stwierdzenie o CI, Continuous Delivery i Continuous Deployment jest prawdziwe?",
                options: [
                    "CI samo w sobie nie oznacza automatycznego wdrożenia, a Continuous Deployment automatyzuje wdrażanie",
                    "CI zawsze wdraża każdą zmianę na produkcję",
                    "Continuous Delivery oznacza, że testy nie są uruchamiane",
                    "Continuous Deployment jest możliwe bez CI i bez gotowego artefaktu"
                ],
                correct: 0
            }
        ]
    }
];

questionGroups[0].questions.push(
    {
        question: "Po co Git oblicza sumę kontrolną przed zapisaniem danych?",
        options: [
            "Aby identyfikować obiekty i wykrywać niekontrolowane zmiany danych",
            "Aby automatycznie rozwiązywać wszystkie konflikty",
            "Aby wyznaczać autora następnego commita",
            "Aby zastąpić kopię repozytorium na dysku"
        ],
        correct: 0
    },
    {
        question: "Jakiego algorytmu sum kontrolnych używa Git według notatki?",
        options: [
            "SHA-1",
            "MD5 wyłącznie dla nazw gałęzi",
            "AES",
            "RSA"
        ],
        correct: 0
    },
    {
        question: "Co przechowuje katalog .git?",
        options: [
            "Metadane i bazę danych wersji repozytorium",
            "Wyłącznie pliki ignorowane",
            "Tylko aktualnie zmodyfikowane pliki",
            "Raporty z testów funkcjonalnych"
        ],
        correct: 0
    },
    {
        question: "Co pokazuje git status w sekcji Changes not staged for commit?",
        options: [
            "Zmiany, które nie zostały dodane do poczekalni",
            "Wyłącznie commity wysłane na serwer",
            "Zmiany przygotowane do następnego commita",
            "Listę wszystkich zdalnych gałęzi"
        ],
        correct: 0
    },
    {
        question: "Co robi git commit --amend?",
        options: [
            "Pozwala uzupełnić ostatni commit lub poprawić jego opis",
            "Tworzy pusty commit dla każdej gałęzi",
            "Wysyła wszystkie lokalne zmiany na serwer",
            "Usuwa całą historię repozytorium"
        ],
        correct: 0
    },
    {
        question: "Co robi git reset HEAD nazwa_pliku?",
        options: [
            "Usuwa plik ze staging area, zachowując jego zmiany w katalogu roboczym",
            "Usuwa plik z dysku i repozytorium",
            "Przywraca zdalną gałąź do poprzedniego stanu",
            "Zatwierdza plik jako nowy commit"
        ],
        correct: 0
    },
    {
        question: "Jaki skutek ma git checkout -- nazwa_pliku według notatki?",
        options: [
            "Przywraca plik do stanu z ostatniej migawki, odrzucając niezapisane zmiany",
            "Dodaje plik do poczekalni",
            "Tworzy nową gałąź o nazwie pliku",
            "Pobiera plik z każdej zdalnej gałęzi"
        ],
        correct: 0
    },
    {
        question: "Które polecenie zmienia nazwę pliku i przygotowuje tę zmianę w Git?",
        options: [
            "git mv stara_nazwa nowa_nazwa",
            "git rename stara_nazwa nowa_nazwa",
            "git branch stara_nazwa nowa_nazwa",
            "git amend stara_nazwa nowa_nazwa"
        ],
        correct: 0
    },
    {
        question: "Które polecenie wyświetla pełne zmiany dołączone do rewizji w historii?",
        options: [
            "git log -p",
            "git status --short",
            "git remote -v",
            "git branch -vv"
        ],
        correct: 0
    },
    {
        question: "Jak wyszukać w historii commity, których komentarz zawiera słowo „naprawa”?",
        options: [
            "git log --grep=\"naprawa\"",
            "git diff --grep=\"naprawa\"",
            "git add --author=\"naprawa\"",
            "git status --since=\"naprawa\""
        ],
        correct: 0
    },
    {
        question: "Które polecenie tworzy lokalną kompletną kopię zdalnego repozytorium?",
        options: [
            "git clone <url>",
            "git fetch --clone <url>",
            "git commit <url>",
            "git branch --remote <url>"
        ],
        correct: 0
    },
    {
        question: "Co wyświetla git remote -v?",
        options: [
            "Skrócone nazwy zdalnych repozytoriów i ich adresy URL",
            "Listę lokalnych commitów bez adresów",
            "Wszystkie pliki nieśledzone",
            "Różnice między katalogiem roboczym a poczekalnią"
        ],
        correct: 0
    },
    {
        question: "Jak zmienić zarejestrowaną nazwę zdalnego repozytorium?",
        options: [
            "git remote rename stara_nazwa nowa_nazwa",
            "git remote branch stara_nazwa nowa_nazwa",
            "git rename remote stara_nazwa nowa_nazwa",
            "git push --rename stara_nazwa nowa_nazwa"
        ],
        correct: 0
    },
    {
        question: "Jak usunąć z rejestru Git zdalne repozytorium o wskazanej nazwie?",
        options: [
            "git remote rm nazwa_repozytorium",
            "git rm nazwa_repozytorium",
            "git branch -d nazwa_repozytorium",
            "git reset remote nazwa_repozytorium"
        ],
        correct: 0
    },
    {
        question: "Jaką dodatkową informację może pokazać git remote show nazwa_repozytorium?",
        options: [
            "Śledzone gałęzie i gałąź, z którą scalane są pobierane zmiany",
            "Treść wszystkich plików lokalnych",
            "Wszystkie niewysłane komentarze do commitów",
            "Wyniki testów jednostkowych"
        ],
        correct: 0
    },
    {
        question: "Który zestaw warunków jest potrzebny, aby wykonać git push?",
        options: [
            "Odpowiednie prawa zapisu i aktualna baza względem serwera",
            "Wyłącznie pusty katalog roboczy",
            "Brak jakichkolwiek lokalnych commitów",
            "Utworzenie nowego repozytorium lokalnego przed każdym wysłaniem"
        ],
        correct: 0
    },
    {
        question: "Co oznacza stan ahead 3 w informacji o synchronizacji gałęzi?",
        options: [
            "Lokalna gałąź ma trzy commity, których nie ma odpowiadająca jej gałąź zdalna",
            "Zdalna gałąź ma trzy commity, których brakuje lokalnie",
            "Lokalna gałąź ma trzy konflikty",
            "Repozytorium ma trzy nieśledzone pliki"
        ],
        correct: 0
    },
    {
        question: "Co oznacza stan behind 1?",
        options: [
            "W gałęzi zdalnej jest commit, którego brakuje lokalnie",
            "Lokalna gałąź ma commit, którego brakuje zdalnie",
            "Lokalny katalog roboczy ma jeden plik zmodyfikowany",
            "Ostatni commit został zmieniony przez amend"
        ],
        correct: 0
    },
    {
        question: "Na co wskazuje HEAD?",
        options: [
            "Na bieżącą gałąź i bieżącą pozycję użytkownika",
            "Na wszystkie pliki ignorowane",
            "Na adres zdalnego serwera",
            "Na ostatni raport testów"
        ],
        correct: 0
    },
    {
        question: "Co robi git branch nazwa_galęzi?",
        options: [
            "Tworzy gałąź, ale nie przełącza na nią",
            "Tworzy gałąź i natychmiast ją scala",
            "Usuwa bieżącą gałąź",
            "Wysyła nową gałąź na serwer"
        ],
        correct: 0
    },
    {
        question: "Co jest równoważne sekwencji git branch nazwa_galęzi, a następnie git checkout nazwa_galęzi?",
        options: [
            "git checkout -b nazwa_galęzi",
            "git merge -b nazwa_galęzi",
            "git reset nazwa_galęzi",
            "git remote add nazwa_galęzi"
        ],
        correct: 0
    },
    {
        question: "Co dzieje się po przełączeniu na inną gałąź?",
        options: [
            "HEAD wskazuje inną gałąź, a katalog roboczy odpowiada jej ostatniej migawce",
            "Wszystkie gałęzie są automatycznie scalane",
            "Historia bieżącej gałęzi jest usuwana",
            "Zmiany są automatycznie wysyłane do zdalnego repozytorium"
        ],
        correct: 0
    },
    {
        question: "Kiedy przełączenie gałęzi może zostać wstrzymane?",
        options: [
            "Gdy niezatwierdzone zmiany lub konflikt stanu plików uniemożliwiają bezpieczne przełączenie",
            "Gdy repozytorium ma co najmniej dwa commity",
            "Gdy istnieje plik .gitignore",
            "Gdy gałąź główna nazywa się main"
        ],
        correct: 0
    },
    {
        question: "Kiedy możliwe jest scalanie typu fast-forward?",
        options: [
            "Gdy gałąź docelowa nie otrzymała nowych commitów od momentu rozgałęzienia",
            "Wyłącznie wtedy, gdy obie gałęzie zmieniły ten sam fragment",
            "Gdy repozytorium nie ma wspólnego przodka",
            "Po rozwiązaniu każdego konfliktu tekstowego"
        ],
        correct: 0
    },
    {
        question: "Jakie migawki bierze pod uwagę three-way merge?",
        options: [
            "Wspólnego przodka oraz ostatnie migawki obu scalanych gałęzi",
            "Wyłącznie pierwszy commit repozytorium",
            "Tylko ostatnią migawkę gałęzi zdalnej",
            "Wszystkie pliki z katalogu .gitignore"
        ],
        correct: 0
    },
    {
        question: "Co robi git merge --abort?",
        options: [
            "Anuluje trwającą operację scalania i przywraca stan sprzed próby merge",
            "Zatwierdza nierozwiązane konflikty",
            "Usuwa wszystkie gałęzie lokalne",
            "Wysyła merge na serwer"
        ],
        correct: 0
    },
    {
        question: "Co należy zrobić z plikiem po ręcznym rozwiązaniu konfliktu merge?",
        options: [
            "Usunąć znaczniki konfliktu, dodać rozwiązany plik do poczekalni i zatwierdzić merge",
            "Zostawić znaczniki i wykonać git pull",
            "Usunąć cały katalog .git",
            "Wykonać rebase opublikowanych commitów"
        ],
        correct: 0
    },
    {
        question: "Jak Git opisuje rebase w skrócie?",
        options: [
            "Odtwarza commity bieżącej gałęzi na wierzchu gałęzi docelowej",
            "Usuwa wszystkie commity gałęzi bieżącej",
            "Kopiuje wyłącznie pliki nieśledzone do gałęzi docelowej",
            "Scalamy nim repozytorium z katalogiem .gitignore"
        ],
        correct: 0
    }
);

questionGroups[1].questions.push(
    {
        question: "Która korzyść wynika z przestrzegania SRP?",
        options: [
            "Mniej zależności i przypadków testowych oraz łatwiejsze zrozumienie klasy",
            "Większa liczba niezależnych odpowiedzialności w jednej klasie",
            "Konieczność modyfikowania wielu klas przy każdej zmianie",
            "Brak możliwości testowania komponentów osobno"
        ],
        correct: 0
    },
    {
        question: "Czego OCP nie zabrania?",
        options: [
            "Naprawiania błędów w istniejącym kodzie",
            "Dodawania nowych wariantów przez rozszerzenie",
            "Używania interfejsów",
            "Rozszerzania systemu o nową funkcjonalność"
        ],
        correct: 0
    },
    {
        question: "Co może być konsekwencją naruszenia LSP?",
        options: [
            "Kod wywołujący musi rozpoznawać konkretne typy i obsługiwać dodatkowe przypadki",
            "Podklasy stają się automatycznie niezależne od klasy bazowej",
            "Wszystkie metody interfejsu stają się opcjonalne",
            "Testy zawsze wykrywają błąd przed uruchomieniem programu"
        ],
        correct: 0
    },
    {
        question: "Jak należy postąpić z zachowaniem, które nie jest wspólne dla wszystkich podtypów?",
        options: [
            "Oddzielić je tak, aby typy nie musiały udawać obsługi niepasującej operacji",
            "Wymusić rzucanie wyjątku w każdej podklasie",
            "Dodać wszystkie możliwe metody do jednej klasy bazowej",
            "Ukryć różnicę w komentarzu"
        ],
        correct: 0
    },
    {
        question: "Jakie metody powinien implementować typ zgodnie z ISP?",
        options: [
            "Tylko metody należące do potrzebnych mu, wyspecjalizowanych interfejsów",
            "Każdą metodę ze wszystkich interfejsów w systemie",
            "Wyłącznie metody statyczne",
            "Tylko metody, których nazwy zaczynają się od „get”"
        ],
        correct: 0
    },
    {
        question: "Jaki podział pokazuje zastosowanie ISP w przykładzie dystrybucji artykułu?",
        options: [
            "Oddziela interfejs sposobów dostawy od interfejsu obliczania kosztów",
            "Łączy wszystkie operacje dostawy i kosztów w każdej klasie",
            "Usuwa wszystkie interfejsy i przenosi metody do jednej klasy",
            "Zastępuje interfejsy zdalnym repozytorium"
        ],
        correct: 0
    },
    {
        question: "Co jest przykładem naruszenia DIP w klasie Komputer?",
        options: [
            "Bezpośrednie tworzenie konkretnych klas systemu operacyjnego i monitora",
            "Przyjmowanie abstrakcji jako argumentów konstruktora",
            "Korzystanie z interfejsów opisujących urządzenia",
            "Wstrzykiwanie zależności z zewnątrz"
        ],
        correct: 0
    },
    {
        question: "Jak bezpośrednia zależność od konkretnych klas wpływa na testowanie?",
        options: [
            "Utrudnia podanie alternatywnych implementacji i testowanie klasy niezależnie",
            "Zawsze upraszcza testowanie wszystkich wariantów",
            "Gwarantuje izolację testów",
            "Nie ma wpływu na testowanie"
        ],
        correct: 0
    },
    {
        question: "Co według DIP powinno zależeć od abstrakcji?",
        options: [
            "Moduły wysokiego i niskiego poziomu",
            "Wyłącznie testy jednostkowe",
            "Tylko klasy bazowe",
            "Wyłącznie konfiguracja repozytorium"
        ],
        correct: 0
    },
    {
        question: "Jakie rodzaje powtórzeń obejmuje DRY?",
        options: [
            "Niepotrzebne powtarzanie czynności i wiedzy, np. w kodzie lub konfiguracji",
            "Powtarzalne uruchamianie niezależnych testów",
            "Wielokrotne zapisywanie historii w Git",
            "Wyłącznie powtarzanie komentarzy w dokumentacji"
        ],
        correct: 0
    },
    {
        question: "Czy KISS oznacza, że każdy algorytm musi być najprostszy z możliwych?",
        options: [
            "Nie; oznacza unikanie zbędnej złożoności, gdy prostsze rozwiązanie spełnia wymagania",
            "Tak; wymagania nie mają znaczenia",
            "Tak; nie wolno używać żadnych algorytmów",
            "Nie; zasada zaleca maksymalną złożoność"
        ],
        correct: 0
    },
    {
        question: "Dlaczego tworzenie kodu „na zapas” może być niekorzystne według YAGNI?",
        options: [
            "Pochłania czas i zasoby, a wymagania mogą się zmienić lub funkcjonalność zostać porzucona",
            "Zawsze zmniejsza koszt utrzymania",
            "Gwarantuje, że przyszłe wymagania się nie zmienią",
            "Uniemożliwia używanie systemu kontroli wersji"
        ],
        correct: 0
    },
    {
        question: "Czego brzytwa Ockhama nie rozstrzyga?",
        options: [
            "Nie służy do oceniania prawdziwości hipotezy",
            "Nie pozwala porównywać liczby założeń",
            "Nie pomaga w ekonomii myślenia",
            "Nie może być stosowana w rozumowaniu"
        ],
        correct: 0
    },
    {
        question: "Co jest wymienione jako praktyka obok zasad SOLID?",
        options: [
            "DRY, KISS, YAGNI i wzorce projektowe",
            "Wyłącznie git reset i git rebase",
            "Tylko testy dymne i testy regresji",
            "Formaty XML, JSON i HTML"
        ],
        correct: 0
    },
    {
        question: "Jaki cel mają dobre praktyki programowania obiektowego opisane w notatce?",
        options: [
            "Kod ma być bardziej poprawny, wydajny oraz łatwiejszy w zarządzaniu i utrzymaniu",
            "Kod ma zawierać jak najwięcej zależności",
            "Każda zmiana ma wymagać przebudowy całego systemu",
            "Programowanie ma być pozbawione testów"
        ],
        correct: 0
    },
    {
        question: "Jakie rozwiązanie wspiera zarówno SRP, jak i testowalność przykładowej klasy?",
        options: [
            "Oddzielenie formatowania i drukowania od klasy przechowującej dane artykułu",
            "Dodanie drukowania, zapisu i formatowania do każdej klasy danych",
            "Zastąpienie metod klasy komentarzami",
            "Zależność wszystkich klas od jednego globalnego obiektu"
        ],
        correct: 0
    }
);

questionGroups[2].questions.push(
    {
        question: "Co oznacza uproszczenie kodu bez zmiany zachowania dla użytkownika?",
        options: [
            "Zmianę wewnętrznej struktury przy zachowaniu zewnętrznej funkcjonalności",
            "Zmianę wymagań bez aktualizacji implementacji",
            "Dodanie nowych funkcji do interfejsu",
            "Usunięcie testów, aby przyspieszyć kompilację"
        ],
        correct: 0
    },
    {
        question: "Czym może być dług techniczny?",
        options: [
            "Niedoskonałością kodu wynikającą z niepełnego zastosowania dobrych technik i wzorców",
            "Listą commitów wysłanych do zdalnego repozytorium",
            "Wymaganiem, aby każdy test był sparametryzowany",
            "Rodzajem sumy kontrolnej pliku"
        ],
        correct: 0
    },
    {
        question: "Co może być pomocne podczas refaktoryzacji?",
        options: [
            "IDE oraz znajomość technik czystego kodu",
            "Wyłączenie wszystkich ostrzeżeń i testów",
            "Usunięcie repozytorium przed zmianą",
            "Zastąpienie kodu binarnym artefaktem"
        ],
        correct: 0
    },
    {
        question: "Co powinien wyjaśniać komentarz, gdy jego treść nie jest oczywista z kodu?",
        options: [
            "Przyczynę nietypowej decyzji technicznej",
            "Każdy operator i nazwę zmiennej",
            "Historię wszystkich commitów",
            "Kod, który został już usunięty"
        ],
        correct: 0
    },
    {
        question: "Jak powinna wyglądać budowa projektu według notatki?",
        options: [
            "Powinna być prosta i nie wymagać wielu zależnych skryptów ani skomplikowanych poleceń",
            "Powinna wymagać wielu ręcznie wykonywanych kroków",
            "Powinna działać wyłącznie na komputerze autora",
            "Powinna omijać system kontroli wersji"
        ],
        correct: 0
    },
    {
        question: "Jak łatwo powinno dać się uruchomić testy jednostkowe?",
        options: [
            "Jednym kliknięciem lub jednym krótkim poleceniem",
            "Wyłącznie przez ręczne przejście każdego pliku",
            "Tylko przez pełne wdrożenie aplikacji",
            "Po wyłączeniu wszystkich narzędzi kontrolnych"
        ],
        correct: 0
    },
    {
        question: "Jak należy postępować z ostrzeżeniami, kontrolami i testami?",
        options: [
            "Nie wyłączać ich bez potrzeby, ponieważ chronią przed błędami i nieprzewidzianymi sytuacjami",
            "Wyłączać je przed każdą zmianą",
            "Zastępować je komentarzami",
            "Uruchamiać wyłącznie po wdrożeniu"
        ],
        correct: 0
    },
    {
        question: "Dlaczego samo przejście testów nie wystarcza do zrozumienia algorytmu?",
        options: [
            "Programista powinien rozumieć algorytm i świadomie obsłużyć przypadki brzegowe",
            "Testy nigdy nie mają żadnej wartości",
            "Algorytm można zrozumieć tylko po wdrożeniu",
            "Testy sprawdzają wyłącznie komentarze"
        ],
        correct: 0
    },
    {
        question: "Jakie położenie zmiennej może poprawić czytelność kodu?",
        options: [
            "Deklaracja blisko miejsca pierwszego użycia",
            "Deklaracja zawsze w osobnym, odległym pliku",
            "Deklaracja na końcu każdego modułu",
            "Deklaracja wyłącznie w komentarzu"
        ],
        correct: 0
    },
    {
        question: "Co powinno być wspólne w konwencjach zespołu?",
        options: [
            "Sposób nazewnictwa, formatowania, użycia nawiasów i organizacji kodu",
            "Wyłącznie liczba commitów na osobę",
            "Kolejność wszystkich testów w systemie",
            "Nazwa prywatnego komputera każdego programisty"
        ],
        correct: 0
    },
    {
        question: "Kiedy metoda może być dobrym kandydatem na metodę statyczną?",
        options: [
            "Gdy dane są przekazywane jako argumenty, funkcja nie korzysta ze stanu obiektu i nie potrzeba polimorfizmu",
            "Zawsze, gdy metoda ma nazwę opisową",
            "Gdy funkcja musi korzystać ze stanu zmiennego obiektu",
            "Gdy podklasy muszą nadpisywać jej zachowanie"
        ],
        correct: 0
    },
    {
        question: "Dlaczego klasy bazowe nie powinny zależeć od podklas?",
        options: [
            "Niezależna klasa bazowa może być używana i dystrybuowana bez znajomości konkretnych podtypów",
            "Podklasy nie mogą dziedziczyć po klasach bazowych",
            "Klasa bazowa zawsze musi być statyczna",
            "Zależność ta jest wymagana przez polimorfizm"
        ],
        correct: 0
    },
    {
        question: "Na czym polega unikanie nawigacji przechodniej?",
        options: [
            "Klasa zna najbliższych współpracowników, a nie cały łańcuch zagnieżdżonych obiektów",
            "Klasa przechowuje wszystkie obiekty w zmiennych globalnych",
            "Każda klasa musi znać wszystkie warstwy aplikacji",
            "Metody nie mogą wywoływać innych metod"
        ],
        correct: 0
    },
    {
        question: "Dlaczego nie należy dziedziczyć stałych bez potrzeby?",
        options: [
            "Dziedziczenie stałych, zwłaszcza przez wiele poziomów, utrudnia ustalenie ich definicji i zależności",
            "Stałe nie mogą być używane w klasach",
            "Dziedziczenie stałych usuwa historię repozytorium",
            "Stałe mogą istnieć wyłącznie w interfejsach testowych"
        ],
        correct: 0
    },
    {
        question: "Jak należy dobierać nazwy metod?",
        options: [
            "Powinny jasno informować o działaniu metody",
            "Powinny być jak najkrótsze, nawet jeśli nic nie opisują",
            "Powinny ukrywać efekty uboczne",
            "Powinny być identyczne dla wszystkich klas"
        ],
        correct: 0
    },
    {
        question: "Co oznacza właściwy poziom abstrakcji w kodzie?",
        options: [
            "Niemieszanie koncepcji wysokiego poziomu ze szczegółami implementacyjnymi",
            "Umieszczanie wszystkich szczegółów w klasie bazowej",
            "Zastąpienie nazw metod numerami",
            "Przeniesienie każdej logiki do konfiguracji"
        ],
        correct: 0
    }
);

questionGroups[3].questions.push(
    {
        question: "Która jednostka może być najmniejszą testowaną jednostką w przykładach z notatki?",
        options: [
            "Metoda, funkcja, klasa albo mały obiekt lub komponent",
            "Wyłącznie cały system produkcyjny",
            "Tylko kompletna infrastruktura sieciowa",
            "Wyłącznie dokumentacja projektu"
        ],
        correct: 0
    },
    {
        question: "Jaki jest cel JUnit?",
        options: [
            "Tworzenie powtarzalnych testów jednostkowych dla programów Java",
            "Automatyczne tworzenie zdalnych repozytoriów",
            "Zarządzanie gałęziami i commitami",
            "Generowanie interfejsu użytkownika"
        ],
        correct: 0
    },
    {
        question: "Jak oznacza się pojedynczy przypadek testowy w przykładzie JUnit?",
        options: [
            "Metodą opatrzoną adnotacją @Test",
            "Plikiem o nazwie .gitignore",
            "Klasą bez żadnych metod",
            "Poleceniem git commit"
        ],
        correct: 0
    },
    {
        question: "Jaka nazwa metody testowej jest bardziej użyteczna?",
        options: [
            "powinienZwrocicBladGdyPierwszyArgumentNieJestLiczba",
            "test1",
            "abc",
            "metoda"
        ],
        correct: 0
    },
    {
        question: "Ile koncepcji lub wymagań najlepiej testować w jednej metodzie testowej?",
        options: [
            "Jedną, aby przypadek był czytelny i jasno wskazywał zachowanie",
            "Wszystkie wymagania systemu naraz",
            "Żadnej, test powinien być pusty",
            "Dokładnie tyle, ile jest klas w projekcie"
        ],
        correct: 0
    },
    {
        question: "Co oznacza happy path w testach?",
        options: [
            "Typowy przepływ z poprawnymi danymi i spełnionymi warunkami",
            "Przypadek awarii infrastruktury",
            "Najtrudniejszy możliwy błąd wejścia",
            "Test, który nie sprawdza wyniku"
        ],
        correct: 0
    },
    {
        question: "Który zestaw zawiera przypadki brzegowe kalkulatora z przykładu?",
        options: [
            "Null, pusty tekst, tekst nieliczbowy, liczby ujemne i przekroczenie zakresu",
            "Wyłącznie dodatnie liczby w środku zakresu",
            "Tylko poprawne teksty bez pustych wartości",
            "Wyłącznie nazwy klas i metod"
        ],
        correct: 0
    },
    {
        question: "Co powinien sprawdzić test metody odejmującej tekstowe reprezentacje liczb?",
        options: [
            "Poprawny wynik dla prawidłowych danych oraz obsługę nieprawidłowych argumentów",
            "Wyłącznie czas kompilacji całego projektu",
            "Tylko wygląd interfejsu",
            "Czy metoda utworzyła zdalną gałąź"
        ],
        correct: 0
    },
    {
        question: "Jaki problem może powodować testowanie często zmienianego komunikatu wyjątku?",
        options: [
            "Test może być zbyt sztywny i przestać odzwierciedlać istotne zachowanie",
            "Test automatycznie stanie się testem integracyjnym",
            "JUnit nie będzie mógł uruchomić żadnych testów",
            "Komunikat zostanie zapisany jako commit"
        ],
        correct: 0
    },
    {
        question: "Do czego służy @AfterEach?",
        options: [
            "Do oznaczenia metody sprzątającej wykonywanej po każdej metodzie testowej",
            "Do jednorazowego uruchomienia przed całą klasą",
            "Do oznaczenia parametru testu",
            "Do pominięcia testu jednostkowego"
        ],
        correct: 0
    },
    {
        question: "Kiedy wykonuje się metodę oznaczoną @AfterAll?",
        options: [
            "Raz po wszystkich testach danej klasy, np. aby zamknąć współdzielone zasoby",
            "Przed każdym testem",
            "Po każdej asercji",
            "Tylko wtedy, gdy test zakończy się błędem"
        ],
        correct: 0
    },
    {
        question: "Co jest zaletą niezależnego przygotowania stanu każdego testu?",
        options: [
            "Testy można uruchamiać pojedynczo i w różnej kolejności bez kaskady awarii",
            "Jeden test może bezpiecznie zmieniać stan pozostałych",
            "Nie trzeba tworzyć żadnych obiektów",
            "Testy zawsze kończą się tym samym błędem"
        ],
        correct: 0
    },
    {
        question: "Jak raportowane są wartości testu używającego @ValueSource?",
        options: [
            "Ta sama metoda jest wykonywana dla kolejnych wartości źródłowych",
            "Metoda jest wykonywana tylko dla pierwszej wartości",
            "Wartości są automatycznie pomijane",
            "Każda wartość tworzy osobny projekt"
        ],
        correct: 0
    },
    {
        question: "Co oznacza zielony fragment na raporcie pokrycia kodu?",
        options: [
            "Fragment został pokryty testami",
            "Fragment zawiera na pewno poprawny algorytm",
            "Fragment nie został skompilowany",
            "Fragment został wysłany do repozytorium"
        ],
        correct: 0
    },
    {
        question: "Czy wysokie pokrycie kodu samo gwarantuje poprawność testów?",
        options: [
            "Nie; pokrycie jest wskaźnikiem, ale samo nie gwarantuje poprawności testów",
            "Tak; każdy wykonany wiersz jest automatycznie poprawny",
            "Tak; nie trzeba wtedy sprawdzać wyników",
            "Nie; pokrycie nie może być mierzone"
        ],
        correct: 0
    },
    {
        question: "Co zrobić, jeśli niejasne wymaganie powoduje pominięcie testu lub oznaczenie go jako ignorowany?",
        options: [
            "Doprecyzować wymagania i przebieg testu",
            "Zostawić test bezterminowo ignorowany",
            "Usunąć wymaganie z dokumentacji",
            "Uznać wynik testu za pozytywny"
        ],
        correct: 0
    },
    {
        question: "Co może podpowiedzieć wzorzec podobnych awarii w wielu testach?",
        options: [
            "Może pomóc zawęzić źródło problemu, np. wspólny rodzaj danych wejściowych",
            "Że należy wyłączyć cały zestaw testów",
            "Że każdy test ma niezależny i niepowiązany błąd",
            "Że pokrycie kodu nie ma znaczenia"
        ],
        correct: 0
    },
    {
        question: "Dlaczego warto dokładniej przetestować otoczenie znalezionego błędu?",
        options: [
            "Ponieważ w pobliżu jednego błędu może znajdować się kolejny",
            "Aby uniknąć dodawania testu regresji",
            "Ponieważ sąsiednie dane nigdy nie mają znaczenia",
            "Aby zastąpić wszystkie testy integracyjne"
        ],
        correct: 0
    }
);

questionGroups[4].questions.push(
    {
        question: "Jakie obszary infrastruktury mogą być objęte testami integracyjnymi?",
        options: [
            "Bazę danych, system plików, konfigurację i komunikację z innymi systemami",
            "Wyłącznie pojedynczą metodę bez jej zależności",
            "Tylko kolor elementów interfejsu",
            "Wyłącznie historię commitów"
        ],
        correct: 0
    },
    {
        question: "Czy testy integracyjne powinny powtarzać wszystkie szczegóły testów jednostkowych?",
        options: [
            "Nie; powinny koncentrować się na współpracy i interfejsach między modułami",
            "Tak; każdy test jednostkowy trzeba wykonać ponownie w każdej integracji",
            "Tak; muszą testować wyłącznie pojedyncze instrukcje",
            "Nie; nie powinny sprawdzać żadnych rezultatów"
        ],
        correct: 0
    },
    {
        question: "Co może zastępować jeszcze niegotowy moduł wyższego poziomu w podejściu Bottom-Up?",
        options: [
            "Symulator potrzebny do uruchomienia i przetestowania modułu niższego poziomu",
            "Commit z gałęzi zdalnej",
            "Plik .gitignore",
            "Test dymny całej aplikacji"
        ],
        correct: 0
    },
    {
        question: "Kiedy podejście Bottom-Up jest szczególnie użyteczne?",
        options: [
            "Gdy większość modułów niskiego poziomu jest już gotowa",
            "Gdy nie istnieje jeszcze żaden moduł",
            "Wyłącznie wtedy, gdy wszystkie testy są ręczne",
            "Gdy projekt nie ma konfiguracji"
        ],
        correct: 0
    },
    {
        question: "Co jest jedną z zalet podejścia Big-Bang?",
        options: [
            "Możliwość szybkiego przetestowania kompletnego, naturalnego przepływu systemu",
            "Wczesne i łatwe wskazanie miejsca każdego błędu",
            "Brak ryzyka późnego wykrycia usterek",
            "Eliminacja potrzeby testów integracyjnych"
        ],
        correct: 0
    },
    {
        question: "Dlaczego test integracyjny może używać MockMvc?",
        options: [
            "Aby wykonać żądanie testowe i sprawdzić rezultat warstwy webowej bez zewnętrznego serwera",
            "Aby automatycznie rozwiązać konflikty Git",
            "Aby zastąpić serwis i bazę danych w produkcji",
            "Aby utworzyć nową gałąź dla każdego żądania"
        ],
        correct: 0
    },
    {
        question: "Do czego służy andDo(print()) w pokazanym teście MockMvc?",
        options: [
            "Drukuje żądanie i odpowiedź, co pomaga diagnozować błąd",
            "Zatwierdza żądanie jako commit",
            "Sprawdza nazwę widoku",
            "Pomija dalsze asercje"
        ],
        correct: 0
    },
    {
        question: "Co zwraca andReturn() w przykładzie testu webowego?",
        options: [
            "Pełny rezultat żądania, którego części można dalej sprawdzać",
            "Nową gałąź Git",
            "Wyłącznie status repozytorium",
            "Listę parametrów testu sparametryzowanego"
        ],
        correct: 0
    },
    {
        question: "Co sprawdza wyrażenie jsonPath(\"$.message\") w teście odpowiedzi?",
        options: [
            "Wartość pola message w zwróconym dokumencie JSON",
            "Nazwę widoku HTML",
            "Kod źródłowy kontrolera",
            "Adres zdalnego repozytorium"
        ],
        correct: 0
    },
    {
        question: "Jaki dodatkowy element odpowiedzi weryfikuje przykład testu JSON?",
        options: [
            "Typ treści application/json;charset=UTF-8",
            "Nazwa bieżącej gałęzi",
            "Liczbę lokalnych commitów",
            "Zawartość pliku .gitignore"
        ],
        correct: 0
    },
    {
        question: "Na czym skupia się test funkcjonalny w odróżnieniu od sprawdzania implementacji?",
        options: [
            "Na zachowaniu systemu widocznym z perspektywy wymagania lub użytkownika",
            "Wyłącznie na strukturze klas i metod",
            "Tylko na liczbie wykonywanych instrukcji",
            "Na wewnętrznej nazwie każdego pola"
        ],
        correct: 0
    },
    {
        question: "Czym testy funkcjonalne różnią się od systemowych?",
        options: [
            "Funkcjonalne sprawdzają konkretny wycinek lub funkcję, a systemowe cały system",
            "Systemowe sprawdzają pojedynczą metodę, a funkcjonalne tylko serwer",
            "Funkcjonalne nie korzystają z wymagań",
            "Nie różnią się zakresem"
        ],
        correct: 0
    },
    {
        question: "Na czym powinien opierać się test funkcjonalny?",
        options: [
            "Na wymaganiach i specyfikacji, danych wejściowych oraz oczekiwanym rezultacie",
            "Wyłącznie na prywatnych szczegółach implementacji",
            "Na założeniu, że każdy wynik jest poprawny",
            "Na nazwie ostatniego commita"
        ],
        correct: 0
    },
    {
        question: "Jaki jest ważny cel oceny wyniku testu funkcjonalnego?",
        options: [
            "Ocena zgodności działania z potrzebami zamawiającego",
            "Ocena liczby klas abstrakcyjnych",
            "Ocena wyłącznie szybkości pracy Git",
            "Ocena nazwy repozytorium"
        ],
        correct: 0
    }
);

questionGroups[5].questions.push(
    {
        question: "Czy testy dymne muszą być manualne?",
        options: [
            "Nie; mogą być manualne lub zautomatyzowane",
            "Tak; automatyzacja testów dymnych jest niemożliwa",
            "Tak; wykonuje je wyłącznie użytkownik końcowy",
            "Nie; mogą być wyłącznie testami jednostkowymi"
        ],
        correct: 0
    },
    {
        question: "Co może sprawdzać test dymny na poziomie jednostkowym?",
        options: [
            "Czy podstawowa funkcja lub metoda daje się uruchomić",
            "Czy każda funkcja całego systemu spełnia wszystkie wymagania",
            "Czy gałąź Git została prawidłowo scalona",
            "Czy wszyscy użytkownicy rozumieją interfejs"
        ],
        correct: 0
    },
    {
        question: "Kiedy test dymny pomaga uniknąć niepotrzebnego wysiłku?",
        options: [
            "Gdy wcześnie wykryje krytyczny błąd i pozwoli wstrzymać dalsze testy wadliwej wersji",
            "Gdy zastąpi wszystkie testy po zakończeniu projektu",
            "Gdy wykonuje się go dopiero po pełnej regresji",
            "Gdy pomija sprawdzanie podstawowych przepływów"
        ],
        correct: 0
    },
    {
        question: "Jaka jest typowa rola testu racjonalności po poprawce?",
        options: [
            "Szybkie sprawdzenie konkretnego zmienionego zachowania przed dalszymi szczegółowymi testami",
            "Pełne sprawdzenie wszystkich funkcji systemu",
            "Testowanie wszystkich możliwych ścieżek aplikacji",
            "Zastąpienie dokumentacji wymagań"
        ],
        correct: 0
    },
    {
        question: "Które podejście regresyjne daje największą pewność, ale jest najmniej ekonomiczne?",
        options: [
            "Ponowne testowanie całej funkcjonalności",
            "Uruchomienie tylko testów priorytetowych",
            "Uruchomienie tylko testów kosztowo uzasadnionych",
            "Pominięcie wszystkich testów"
        ],
        correct: 0
    },
    {
        question: "Na czym polega kosztowo uzasadniony wybór testów regresji?",
        options: [
            "Na wyborze testów, których ponowne uruchomienie jest opłacalne względem czasu i kosztów",
            "Na uruchomieniu wyłącznie najdłuższych testów",
            "Na losowym usuwaniu testów z zestawu",
            "Na ponownym testowaniu każdego wiersza osobno"
        ],
        correct: 0
    },
    {
        question: "Co oznacza priorytetowe podejście do regresji?",
        options: [
            "Najpierw uruchamia się przypadki o najwyższym znaczeniu",
            "Najpierw pomija się krytyczne funkcje",
            "Testy wykonuje się w kolejności alfabetycznej nazw",
            "Uruchamia się tylko nowe funkcje"
        ],
        correct: 0
    },
    {
        question: "Czym jest hybrydowe podejście do testów regresji?",
        options: [
            "Połączeniem wyboru testów ze względu na koszt i ich priorytet",
            "Połączeniem testów manualnych bez automatycznych",
            "Uruchomieniem wszystkich testów równocześnie",
            "Zastąpieniem regresji testami dymnymi"
        ],
        correct: 0
    },
    {
        question: "Które aspekty ocenia użyteczność produktu?",
        options: [
            "Czy użytkownik skutecznie osiąga cel, sprawnie wykonuje zadania i rozumie interfejs",
            "Wyłącznie liczbę plików źródłowych",
            "Tylko czas tworzenia commita",
            "Wyłącznie zgodność z formatem JSON"
        ],
        correct: 0
    },
    {
        question: "Co jest ważne podczas testów użyteczności z udziałem użytkowników?",
        options: [
            "Obserwowanie rzeczywistych zachowań, które mogą ujawnić nieprzewidziane problemy",
            "Unikanie obserwacji użytkowników",
            "Sprawdzanie wyłącznie kodu bez uruchamiania produktu",
            "Ocenianie tylko zgodności z konwencją nazewniczą"
        ],
        correct: 0
    },
    {
        question: "Która metoda użyteczności polega na kontrolowanej obserwacji w laboratorium?",
        options: [
            "Testy laboratoryjne",
            "Testy na korytarzu",
            "Testy regresji",
            "Testy sparametryzowane"
        ],
        correct: 0
    },
    {
        question: "Kto przeprowadza testy eksperckie użyteczności?",
        options: [
            "Specjaliści oceniający rozwiązanie na podstawie swojej wiedzy i doświadczenia",
            "Wyłącznie przypadkowi użytkownicy na korytarzu",
            "Automatycznie system kontroli wersji",
            "Tylko autor ostatniego commita"
        ],
        correct: 0
    }
);

questionGroups[6].questions.push(
    {
        question: "Który zespół działań należy do zapewniania jakości?",
        options: [
            "Zarządzanie kodem, dobre praktyki, refaktoryzacja, testowanie i nadzór nad całym procesem",
            "Wyłącznie jednorazowe uruchomienie aplikacji",
            "Tylko poprawianie formatowania po wdrożeniu",
            "Usunięcie dokumentacji i kontroli zmian"
        ],
        correct: 0
    },
    {
        question: "Co może obejmować kontrola jakości?",
        options: [
            "Testowanie wersji, dokumentację testów, zgodność ze standardami i weryfikację poprawek",
            "Wyłącznie planowanie budżetu",
            "Tylko tworzenie gałęzi Git",
            "Automatyczne wdrożenie każdej zmiany na produkcję"
        ],
        correct: 0
    },
    {
        question: "Które metodyki są wymienione jako wspierające zapewnianie jakości?",
        options: [
            "PRINCE2, PMBOK, RUP i MSF",
            "JUnit, MockMvc, JSONPath i Git",
            "HTML, XML, CSS i TCP",
            "Top-Down, Bottom-Up, Big-Bang i fast-forward"
        ],
        correct: 0
    },
    {
        question: "Czy metodyki zarządzania procesem zastępują testowanie i kontrolę zmian?",
        options: [
            "Nie; organizują zarządzanie i procesy, ale ich nie zastępują",
            "Tak; po ich wdrożeniu testy nie są potrzebne",
            "Tak; zastępują repozytorium kodu",
            "Nie; nie mają związku z organizacją procesu"
        ],
        correct: 0
    },
    {
        question: "Jaki jest sens częstego przesyłania zmian w praktyce CI?",
        options: [
            "Ogranicza konflikty i pozwala szybciej wykrywać oraz lokalizować problemy",
            "Zwiększa liczbę dużych, nieznanych zmian",
            "Uniemożliwia aktualizowanie głównej gałęzi",
            "Zastępuje proces budowania projektu"
        ],
        correct: 0
    },
    {
        question: "Jakie wymaganie dotyczące gałęzi podlegających CI podaje notatka?",
        options: [
            "Ich liczba powinna być ograniczona, a każda powinna zawierać kod nadający się do wdrożenia",
            "Powinna istnieć nieograniczona liczba gałęzi z niedziałającym kodem",
            "Każda gałąź musi być odłączona od repozytorium",
            "Do CI można używać wyłącznie gałęzi bez commitów"
        ],
        correct: 0
    },
    {
        question: "Co powinno znajdować się w repozytorium, aby budowanie w CI było możliwe?",
        options: [
            "Wszystkie elementy potrzebne do zbudowania artefaktu",
            "Wyłącznie gotowe zrzuty ekranu aplikacji",
            "Tylko pliki tymczasowe z komputera autora",
            "Jedynie opisy commitów"
        ],
        correct: 0
    },
    {
        question: "Jakie rezultaty CI powinny być widoczne dla zespołu?",
        options: [
            "Status pipeline'u, raporty testów, wykryte błędy i wygenerowane artefakty",
            "Wyłącznie lokalny katalog roboczy jednej osoby",
            "Tylko nazwy wszystkich gałęzi",
            "Wyłącznie treści komentarzy w kodzie"
        ],
        correct: 0
    },
    {
        question: "Co oznacza, że Continuous Delivery przygotowuje artefakt do wdrożenia?",
        options: [
            "Po CI artefakt jest zbudowany, przetestowany i gotowy, ale samo wdrożenie zwykle wymaga decyzji lub osobnej operacji",
            "Artefakt nie jest budowany ani testowany",
            "Każda zmiana jest automatycznie wdrażana bez żadnej decyzji",
            "Dostarczanie wyklucza generowanie artefaktu"
        ],
        correct: 0
    },
    {
        question: "Jakie mechanizmy wspierają bezpieczne Continuous Deployment?",
        options: [
            "Sprawne testy, monitorowanie, rollback, konfiguracja środowisk i nadzór nad wersjami",
            "Wyłączone testy i brak monitorowania",
            "Wyłącznie ręczne kopiowanie plików",
            "Brak konfiguracji środowisk"
        ],
        correct: 0
    }
);

questionGroups[0].questions.push(
    {
        question: "Zaznacz prawdziwe stwierdzenia o Git i rozproszonych systemach kontroli wersji.",
        type: "multiple",
        options: [
            "Każdy klient pobiera kompletną kopię repozytorium wraz z historią",
            "Większość operacji można wykonywać lokalnie bez połączenia z serwerem",
            "Można pracować z wieloma zdalnymi repozytoriami",
            "Każdy commit wymaga połączenia z centralnym serwerem"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które stwierdzenia poprawnie opisują git fetch?",
        type: "multiple",
        options: [
            "Pobiera rewizje, których brakuje lokalnie",
            "Automatycznie scala pobrane zmiany z bieżącą gałęzią",
            "Nie zmienia stanu plików w katalogu roboczym",
            "Pobrane zmiany można scalić osobnym poleceniem"
        ],
        correct: [0, 2, 3]
    }
);

questionGroups[1].questions.push(
    {
        question: "Które stwierdzenia poprawnie opisują zasady SOLID?",
        type: "multiple",
        options: [
            "SRP zaleca jedną odpowiedzialność klasy",
            "OCP zaleca otwartość na rozszerzenie i zamknięcie na modyfikację",
            "LSP wymaga, by podtyp mógł zastąpić typ bazowy bez zakłócenia działania",
            "ISP wymaga, by każda klasa implementowała wszystkie metody systemu"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które rozwiązania są zgodne z zasadą odwrócenia zależności (DIP)?",
        type: "multiple",
        options: [
            "Moduły wysokiego i niskiego poziomu zależą od abstrakcji",
            "Abstrakcje zależą od szczegółów implementacyjnych",
            "Konkretne implementacje zależą od abstrakcji",
            "Zależności można przekazać do obiektu przez konstruktor"
        ],
        correct: [0, 2, 3]
    }
);

questionGroups[2].questions.push(
    {
        question: "Które praktyki wspierają czytelny i czysty kod?",
        type: "multiple",
        options: [
            "Aktualizowanie lub usuwanie nieaktualnych komentarzy",
            "Używanie nazwanych stałych zamiast powtarzanych surowych wartości",
            "Usuwanie nieużywanego i nieosiągalnego kodu",
            "Pozostawianie zakomentowanego kodu jako archiwum implementacji"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które sytuacje są sygnałami do rozważenia refaktoryzacji?",
        type: "multiple",
        options: [
            "Występują bardzo duże klasy lub długie metody",
            "Dodanie funkcjonalności staje się trudne",
            "Kod zawiera martwe lub powtarzające się fragmenty",
            "Każda zmiana zachowuje zewnętrzne działanie programu"
        ],
        correct: [0, 1, 2]
    }
);

questionGroups[3].questions.push(
    {
        question: "Które działania należą do typowego cyklu TDD?",
        type: "multiple",
        options: [
            "Najpierw napisać test, który jeszcze nie przechodzi",
            "Uruchomić test i potwierdzić, że wykrywa brakującą funkcjonalność",
            "Napisać tylko tyle kodu, ile potrzeba do przejścia testu",
            "Po przejściu testu uporządkować kod bez zmiany jego działania",
            "Najpierw napisać całą implementację, a testy dodać po wdrożeniu"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Które stwierdzenia opisują właściwości F.I.R.S.T.?",
        type: "multiple",
        options: [
            "Fast: testy powinny działać szybko",
            "Independent: testy powinny dać się uruchamiać osobno i w dowolnej kolejności",
            "Repeatable: wynik powinien być taki sam w różnych środowiskach",
            "Self-validating: wynik testu powinien być jednoznaczny",
            "Timely: test jednostkowy powinien powstać bezpośrednio przed testowanym kodem"
        ],
        correct: [0, 1, 2, 3, 4]
    }
);

questionGroups[4].questions.push(
    {
        question: "Które stwierdzenia poprawnie rozróżniają testy czarnoskrzynkowe i białoskrzynkowe?",
        type: "multiple",
        options: [
            "Test czarnoskrzynkowy opiera się na wejściach, oczekiwanych wynikach i specyfikacji",
            "Test czarnoskrzynkowy wymaga znajomości wewnętrznej implementacji",
            "Test białoskrzynkowy może wykorzystywać wiedzę o strukturze i przepływie kodu",
            "Testy czarnoskrzynkowe mogą być używane na różnych poziomach testowania"
        ],
        correct: [0, 2, 3]
    },
    {
        question: "Które stwierdzenia prawidłowo opisują strategie integracji modułów?",
        type: "multiple",
        options: [
            "Top-Down rozpoczyna się od modułów wysokiego poziomu i może używać stubów",
            "Bottom-Up rozpoczyna się od niższych warstw i łączy je stopniowo z wyższymi",
            "Big-Bang integruje wiele modułów jednocześnie, przez co błędy mogą być trudniejsze do zlokalizowania",
            "Big-Bang zwykle pozwala najwcześniej i najłatwiej wskazać moduł powodujący usterkę"
        ],
        correct: [0, 1, 2]
    }
);

questionGroups[5].questions.push(
    {
        question: "Które cechy pasują do testu dymnego?",
        type: "multiple",
        options: [
            "Jest szybkim, wstępnym sprawdzeniem podstawowych funkcji",
            "Pomaga zdecydować, czy wersję warto dalej testować",
            "Może być wykonywany ręcznie lub automatycznie",
            "Musi szczegółowo sprawdzać każdy warunek w całym systemie"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które stwierdzenia dotyczące testów regresji są prawdziwe?",
        type: "multiple",
        options: [
            "Uruchamia się je ponownie po zmianach, by wykryć zepsucie wcześniej działającej funkcjonalności",
            "Są przydatne po naprawie błędu lub zmianie konfiguracji",
            "Można wybierać testy według kosztu, priorytetu lub podejścia hybrydowego",
            "Zastępują testy jednostkowe po każdej zmianie"
        ],
        correct: [0, 1, 2]
    }
);

questionGroups[6].questions.push(
    {
        question: "Które działania są typowymi praktykami ciągłej integracji (CI)?",
        type: "multiple",
        options: [
            "Częste integrowanie zmian z głównym repozytorium",
            "Automatyczne budowanie projektu i uruchamianie testów",
            "Udostępnianie zespołowi wyników pipeline'u i raportów",
            "Dodawanie testu, który wykryje ponowne wystąpienie naprawionego błędu",
            "Wymaganie ręcznego wdrożenia każdej zmiany na produkcję jako części CI"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Które stwierdzenia poprawnie odróżniają CI, Continuous Delivery i Continuous Deployment?",
        type: "multiple",
        options: [
            "CI obejmuje regularną integrację zmian, budowanie i testowanie",
            "Continuous Delivery przygotowuje przetestowany artefakt gotowy do wdrożenia",
            "Continuous Delivery zwykle pozostawia decyzję o wdrożeniu osobnej operacji lub zatwierdzeniu",
            "Continuous Deployment automatycznie wdraża artefakt po przejściu procesu",
            "Samo CI oznacza automatyczne wdrożenie każdej zmiany na produkcję"
        ],
        correct: [0, 1, 2, 3]
    }
);

questionGroups[0].questions.push(
    {
        question: "Które stwierdzenia poprawnie opisują git reset --soft i git reset --hard?",
        type: "multiple",
        options: [
            "Soft reset przesuwa HEAD i pozostawia zmiany z cofniętych commitów w poczekalni",
            "Hard reset usuwa zmiany z poczekalni i katalogu roboczego",
            "Hard reset przywraca stan wskazanej migawki",
            "Soft reset jest twardym resetem, który zawsze usuwa zmiany z dysku",
            "Oba warianty resetu zachowują zmiany z cofniętych commitów bez ryzyka utraty"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które sytuacje mogą wstrzymać przełączenie gałęzi poleceniem git checkout?",
        type: "multiple",
        options: [
            "Niezatwierdzone zmiany w katalogu roboczym",
            "Zmiany przygotowane w poczekalni",
            "Konflikt stanu plików pomiędzy gałęziami",
            "Istnienie dowolnego commita na bieżącej gałęzi",
            "Brak nazwy zdalnego repozytorium"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które cechy odpowiadają trzem głównym sekcjom repozytorium Git?",
        type: "multiple",
        options: [
            "Working Directory to bieżący zestaw edytowalnych plików projektu",
            "Staging Area zawiera zmiany przygotowane do następnego commita",
            ".git przechowuje metadane i bazę danych wersji",
            "Staging Area zawiera wszystkie pliki ze wszystkich gałęzi",
            ".git jest katalogiem z kopią tylko bieżącej wersji bez historii"
        ],
        correct: [0, 1, 2]
    }
);

questionGroups[1].questions.push(
    {
        question: "Które praktyki są zgodne z zasadą YAGNI?",
        type: "multiple",
        options: [
            "Nie tworzyć obsługi wielu przyszłych formatów bez wiarygodnego wymagania",
            "Najpierw zaimplementować aktualnie potrzebny wariant",
            "Unikać kodu na zapas, który będzie trudny do późniejszego utrzymania",
            "Projektować abstrakcyjny system dla trzynastu wariantów przed pojawieniem się jednego",
            "Dodawać każdą hipotetyczną funkcję od razu"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które stwierdzenia prawidłowo opisują DRY i KISS?",
        type: "multiple",
        options: [
            "DRY ogranicza niepotrzebne powielanie wiedzy i powtarzalnych czynności",
            "DRY można realizować przez wydzielenie funkcji, stałych lub modularizację",
            "KISS zaleca prostszą konstrukcję, gdy spełnia wymagania",
            "KISS oznacza, że każdy algorytm musi być najbardziej prosty możliwy",
            "DRY nakazuje kopiować ten sam fragment do każdego miejsca jego użycia"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które stwierdzenia dotyczą brzytwy Ockhama?",
        type: "multiple",
        options: [
            "Wśród wyjaśnień zgodnych z obserwacjami preferowane jest najprostsze",
            "Wykorzystuje najmniejszą liczbę pojęć i założeń",
            "Może być pomocna przy ocenie wygody i prostoty teorii",
            "Nie służy do rozstrzygania prawdziwości hipotezy",
            "Wymaga utworzenia jak najbardziej skomplikowanego wyjaśnienia"
        ],
        correct: [0, 1, 2, 3]
    }
);

questionGroups[2].questions.push(
    {
        question: "Które elementy należy usunąć lub poprawić jako część czystego kodu?",
        type: "multiple",
        options: [
            "Nieaktualne komentarze",
            "Zakomentowany stary kod",
            "Nieosiągalne bloki, martwe funkcje i nieużywane importy",
            "Nazwane stałe opisujące często używane granice",
            "Czytelne nazwy zmiennych, które opisują kolejny etap algorytmu"
        ],
        correct: [0, 1, 2]
    },
    {
        question: "Które praktyki pomagają ograniczyć nadmierną złożoność funkcji?",
        type: "multiple",
        options: [
            "Jedna logiczna operacja na funkcję",
            "Możliwie krótka lista argumentów",
            "Zwracanie wyniku zamiast częstego używania argumentów wyjściowych",
            "Dodanie jednego argumentu boolean sterującego dwoma zasadniczo innymi działaniami",
            "Rozbijanie kodu na małe, jasne części"
        ],
        correct: [0, 1, 2, 4]
    }
);

questionGroups[3].questions.push(
    {
        question: "Które stwierdzenia opisują pokrycie kodu i wystarczalność zestawu testów?",
        type: "multiple",
        options: [
            "Narzędzia pokrycia pomagają wskazać fragmenty nieobjęte testami",
            "Zielony fragment oznacza pokrycie przez test",
            "Czerwony fragment nie został wykonany przez testowany zestaw",
            "100% pokrycia samo w sobie gwarantuje kompletność testów",
            "Zestaw jest wystarczający, gdy kontroluje istotne warunki i przypadki brzegowe"
        ],
        correct: [0, 1, 2, 4]
    },
    {
        question: "Które elementy należy uwzględnić przy projektowaniu przypadków testowych?",
        type: "multiple",
        options: [
            "Puste struktury danych",
            "Pierwszy i ostatni element",
            "Wartość zero i maksymalną dopuszczalną wartość",
            "Wyłącznie przypadek najbardziej typowy",
            "Wymagane obliczenia i istotne warunki"
        ],
        correct: [0, 1, 2, 4]
    }
);

questionGroups[4].questions.push(
    {
        question: "Które stwierdzenia poprawnie opisują testy jednostkowe i integracyjne?",
        type: "multiple",
        options: [
            "Testy jednostkowe weryfikują poprawność pojedynczych modułów",
            "Testy integracyjne sprawdzają komunikację i interfejsy między modułami",
            "Testy integracyjne są mało istotne, gdy istnieją testy jednostkowe",
            "Oba rodzaje testów mogą być częściami zestawu automatycznego",
            "Test jednostkowy zawsze integruje cały system"
        ],
        correct: [0, 1, 3]
    },
    {
        question: "Które cechy charakteryzują strategie Top-Down i Bottom-Up?",
        type: "multiple",
        options: [
            "Top-Down rozpoczyna od modułów wysokiego poziomu",
            "Top-Down może zastępować dolne moduły stubami",
            "Bottom-Up łączy stopniowo niższe warstwy z wyższymi",
            "Bottom-Up zawsze integruje wszystkie moduły w jednym kroku",
            "Obie strategie mogą być stosowane do stopniowego sprawdzania integracji"
        ],
        correct: [0, 1, 2, 4]
    }
);

questionGroups[5].questions.push(
    {
        question: "Które pytania dotyczą kluczowych cech testów dymnych i regresji?",
        type: "multiple",
        options: [
            "Test dymny wstępnie sprawdza podstawowe funkcje",
            "Test dymny może pomóc zdecydować, czy warto kontynuować szczegółowe testowanie",
            "Test regresji ponownie uruchamia testy po zmianie systemu",
            "Test regresji zastępuje konieczność testów jednostkowych",
            "Dobór testów regresji może uwzględniać koszt i priorytet"
        ],
        correct: [0, 1, 2, 4]
    }
);

questionGroups[6].questions.push(
    {
        question: "Które elementy są wymagane do bezpiecznego Continuous Deployment?",
        type: "multiple",
        options: [
            "Sprawne testy i wysoki poziom automatyzacji",
            "Monitorowanie działania wdrożenia",
            "Mechanizm rollbacku i kontrola wersji",
            "Konfiguracja środowisk oraz nadzór nad wydaniem",
            "Brak automatycznego budowania i testowania"
        ],
        correct: [0, 1, 2, 3]
    },
    {
        question: "Które stwierdzenia prawidłowo opisują Continuous Delivery?",
        type: "multiple",
        options: [
            "Po pomyślnym CI artefakt jest zbudowany i przetestowany",
            "Artefakt jest gotowy do wdrożenia",
            "Proces zwykle pozostawia decyzję o wdrożeniu do osobnej operacji lub zatwierdzenia",
            "Wdrożenie na produkcję musi następować automatycznie po każdym commicie",
            "Continuous Delivery oznacza Continuous Deployment"
        ],
        correct: [0, 1, 2]
    }
);

questionGroups.push({
    name: "secret service",
    questions: [
        {
            question: "Która operacja Git służy do połączenia wielu commitów w jeden?",
            options: [
                "cherry-pick",
                "squash",
                "checkout",
                "pull"
            ],
            correct: 1
        },
        {
            question: "Co oznacza „ahead” w kontekście monitorowania zdalnych gałęzi?",
            options: [
                "Lokalne repozytorium ma zatwierdzone zmiany nieobecne w zdalnym repozytorium.",
                "Lokalne repozytorium ma niezatwierdzone zmiany nieobecne w zdalnym repozytorium.",
                "Zdalne repozytorium ma zatwierdzone zmiany nieobecne w lokalnym repozytorium.",
                "Inny członek zespołu programistycznego właśnie edytuje kod obecny w zdalnej gałęzi."
            ],
            correct: 0
        },
        {
            question: "Które zdanie dotyczące GIT jest prawdziwe?",
            options: [
                "Zmiany bazy dla scalania dokonuje się poleceniem merge.",
                "Polecenie reset może być użyte do wycofania rewizji plików.",
                "Gałąź master w git flow jest po to, aby dokonywać w niej czynności testujących i stabilizujących oprogramowanie.",
                "Konsekwencją miękkiego resetu jest to, że zmiany, począwszy od wskazanej rewizji, trafiają do poczekalni."
            ],
            correct: [1, 3]
        },
        {
            question: "Reguła „Moduły wysokopoziomowe, składające się na oprogramowanie, nie powinny być w ścisłej zależności od modułów niskopoziomowych” jest częścią:",
            options: [
                "YAGNI.",
                "SOLID.",
                "FIRST.",
                "TDD."
            ],
            correct: 1
        },
        {
            question: "Które stwierdzenie dotyczy SOLID?",
            options: [
                "Chcemy tworzyć kod, gdzie podklasy mogą zastępować klasy bazowe.",
                "Nie chcemy niepotrzebnie komplikować kodu.",
                "Chcemy tworzyć mniejsze interfejsy.",
                "Chcemy rozszerzać działanie klas bez konieczności modyfikowania istniejącego kodu."
            ],
            correct: [0, 2, 3]
        },
        {
            question: "Która reguła mówi, że większość systemów pracuje lepiej, jeśli są zbudowane prosto, niż jeśli ich budowa jest skomplikowana?",
            options: [
                "Żadna z pozostałych odpowiedzi.",
                "YAGNI.",
                "SOLID.",
                "DRY."
            ],
            correct: 0
        },
        {
            question: "Refaktoryzacja to:",
            options: [
                "Pisanie nowych funkcji z zastosowaniem reguł pisania dobrego kodu.",
                "Przekształcenie istniejącego kodu do lepszej postaci.",
                "Proces powiększania długu technicznego.",
                "Synonim pisania testów automatycznych."
            ],
            correct: 1
        },
        {
            question: "Kiedy warto zastanowić się nad refaktoryzacją kodu oprogramowania?",
            options: [
                "Fragmenty kodu stosują odmienne wzorce programistyczne.",
                "Jest dużo komentarzy objaśniających działanie kodu.",
                "Są długie klasy.",
                "Jest obecny martwy kod."
            ],
            correct: [0, 1, 2, 3]
        },
        {
            question: "Które zdanie dotyczące dobrych praktyk związanych z argumentami funkcji jest fałszywe?",
            options: [
                "Lista argumentów może być dowolnie długa.",
                "Należy unikać argumentów logicznych w funkcjach.",
                "Nazwy funkcji powinny być samodokumentujące się.",
                "Należy unikać argumentów wyjściowych w funkcjach."
            ],
            correct: 0
        },
        {
            question: "Co jest przykładem dobrej praktyki pisania kodu obiektowego?",
            options: [
                "Zadeklarowanie funkcji statycznej ogólnego przeznaczenia w specjalizowanej klasie.",
                "Użycie polimorfizmu zamiast instrukcji warunkowej.",
                "Klasa publiczna zagłębiona w innej klasie.",
                "Unikanie wielopoziomowej nawigacji w stylu obiektKlasy1.getObiektKlasy2.getObiektKlasy3.*."
            ],
            correct: [1, 3]
        },
        {
            question: "Reguła FIRST dotyczy:",
            options: [
                "Pisania kodu źródłowego.",
                "Pisania testów.",
                "Zapisywania migawek w repozytorium kodu.",
                "Ciągłego wdrażania."
            ],
            correct: 1
        },
        {
            question: "Co to znaczy wg TDD, że testy są od siebie niezależne?",
            options: [
                "Jeden test nie powinien konfigurować warunków do następnego testu.",
                "Testy powinno dać się uruchomić w dowolnej kolejności.",
                "Testy powinny być powtarzalne w każdym środowisku.",
                "Brak danego środowiska nie może spowodować kłopotów z uruchomieniem testów."
            ],
            correct: [0, 1]
        },
        {
            question: "„Brudne testy” to:",
            options: [
                "Testy pisane dla istniejącego kodu produkcyjnego.",
                "Testy, których kod nie trzyma standardów jakości.",
                "Testy, których kod nie jest samodokumentujący.",
                "Testy, których kod zawiera komentarze."
            ],
            correct: 1
        },
        {
            question: "Testy jednostkowe sprawdzają:",
            options: [
                "Poprawność działania pojedynczych metod lub obiektów.",
                "Poprawność działania wyłącznie pojedynczych obiektów.",
                "Zgodność pojedynczych wymagań funkcjonalnych z wykonanym oprogramowaniem.",
                "Poprawność współpracy bazy danych z implementowanym oprogramowaniem."
            ],
            correct: 0
        },
        {
            question: "Asercja to:",
            options: [
                "Warunkowe uruchomienie testu.",
                "Weryfikacja założeń wobec kodu.",
                "Parametryzowanie testu.",
                "Wykonanie testu wielokrotnie z różnymi wartościami parametrów."
            ],
            correct: 1
        },
        {
            question: "Które zapisy mają poprawną składnię natywnych asercji JUnit?",
            options: [
                "assertEquals(10, dodawanie(20, 10))",
                "assertThat(wyjątek).isInstanceOf(NumberFormatException.class)",
                "assertTrue(Numbers.isOdd(liczba))",
                "assumeFalse(1 < 0)"
            ],
            correct: [0, 2]
        },
        {
            question: "Adapter to wzorzec projektowy:",
            options: [
                "Konstrukcyjny.",
                "Strukturalny.",
                "Czynnościowy.",
                "Stanowy."
            ],
            correct: 1
        },
        {
            question: "Testy top-down to:",
            options: [
                "Testy, gdzie jako pierwsze są testowane moduły znajdujące się na najwyższym poziomie.",
                "Testy, gdzie jako pierwsze są testowane moduły znajdujące się na najniższym poziomie.",
                "Testy sprawdzające, bez wchodzenia w szczegóły, czy jest celowe i możliwe prowadzenie dalszych bardziej szczegółowych testów.",
                "Brak poprawnej odpowiedzi."
            ],
            correct: 0
        },
        {
            question: "Testy regresji to:",
            options: [
                "Testy, które mają sprawdzać poprawność programistyczną współpracy pomiędzy modułami oprogramowania.",
                "Testy sprawdzające, bez wchodzenia w szczegóły, czy jest celowe i możliwe prowadzenie dalszych bardziej szczegółowych testów.",
                "Testy skupiające się na pomiarze zdolności oprogramowania do zaspokojenia potrzeb jego użytkowników.",
                "Testy sprawdzające, czy uprzednio wytworzone i przetestowane oprogramowanie nadal działa poprawnie po wprowadzonej zmianie."
            ],
            correct: 3
        },
        {
            question: "Ciągłe wdrażanie (CD) to:",
            options: [
                "Częste i regularne włączanie bieżących zmian w kodzie do głównego repozytorium.",
                "Regularne generowanie pewnego artefaktu, który może być dostarczony użytkownikom końcowym.",
                "Regularne umieszczanie w środowisku produkcyjnym pewnego artefaktu.",
                "Częste łączenie i usuwanie gałęzi w repozytorium kodu."
            ],
            correct: 2
        },
        {
            question: "Które polecenie GIT służy do scalenia gałęzi (merge)?",
            options: [
                "rebase",
                "merge",
                "branch",
                "init"
            ],
            correct: 1
        },
        {
            question: "Które zdanie dotyczące rozwiązywania konfliktów w GIT jest fałszywe?",
            options: [
                "Konflikty mogą występować podczas scalania gałęzi.",
                "GIT dodaje automatycznie znaczniki rozwiązywania konfliktu do plików.",
                "W momencie rozwiązania konfliktów w poszczególnych plikach, GIT automatycznie dokończy proces scalania.",
                "Do rozwiązania konfliktu wystarczy notatnik, nie trzeba specjalistycznego oprogramowania."
            ],
            correct: 2
        },
        {
            question: "Rolą GIT hooks jest:",
            options: [
                "Umożliwienie reagowania na zdarzenia zachodzące w repozytorium.",
                "Obowiązkowe uczestnictwo przy scalaniu gałęzi w GIT flow.",
                "Bycie wskaźnikiem (hakiem), przez który można odwołać się do wybranej migawki.",
                "Dostarczenie edytora do rozwiązywania konfliktów w plikach."
            ],
            correct: 0
        },
        {
            question: "Która zasada mówi, że jeśli klasa jest podtypem drugiej klasy, to powinno być możliwe zastąpienie drugiej klasy przez pierwszą bez zakłócenia działania programu?",
            options: [
                "Zasada segregacji interfejsów.",
                "Zasada odwrócenia zależności.",
                "Zasada podstawienia Liskov.",
                "Zasada otwarte-zamknięte."
            ],
            correct: 2
        },
        {
            question: "Jakie są zalety posiadania jednej odpowiedzialności przez klasę?",
            options: [
                "Klasa ma mniej przypadków testowych.",
                "Klasa ma mniej zależności.",
                "Małe i dobrze zorganizowane klasy są łatwiejsze do przeszukiwania.",
                "Brak konieczności stosowania wzorców projektowych."
            ],
            correct: [0, 1, 2]
        },
        {
            question: "Reguła DRY zachęca do:",
            options: [
                "Tworzenia migawek o zakresie pojedynczej funkcji oprogramowania.",
                "Unikania powtórzeń podczas pisania kodu źródłowego.",
                "Unikania manualnych wielokrotnych czynności związanych z testowaniem oprogramowania.",
                "Przyjęcia prostoty jako kluczowego celu podczas projektowania."
            ],
            correct: 1
        },
        {
            question: "Które określenia dotyczą długu technicznego?",
            options: [
                "Koszt sprzętu potrzebnego do uruchomienia programu.",
                "Czas potrzebny na przeszkolenie użytkowników programu.",
                "Rezultat niedoskonałości kodu programu.",
                "Koszt naprawy niedoskonałości kodu programu."
            ],
            correct: [2, 3]
        },
        {
            question: "Które z poniższych elementów nie są martwym kodem?",
            options: [
                "Przestarzały komentarz.",
                "Definicja funkcji, która nie jest wywoływana.",
                "Magiczna liczba.",
                "Blok obsługi wyjątku w kodzie nie zwracającym tego wyjątku."
            ],
            correct: [0, 2]
        },
        {
            question: "Jak powinno się pisać dobre komentarze w kodzie?",
            options: [
                "Powinno się unikać komentarzy zawierających dane z systemu kontroli wersji.",
                "Nie powinno się komentować prostych instrukcji w stylu „++licznik”.",
                "Nie trzeba unikać komentarzy zawierających zakomentowany kod.",
                "Komentarze powinny być pisane w jednym języku."
            ],
            correct: [0, 1, 3]
        },
        {
            question: "Wskaż zdanie fałszywe w kontekście praktyk pisania dobrego kodu.",
            options: [
                "Nazwane stałe są lepsze niż użycie surowych liczb w kodzie.",
                "Z perspektywy trudności czytania kodu, bez znaczenia, czy używa się warunków pozytywnych, czy negatywnych.",
                "Jest wskazane, żeby tworzyć abstrakcje rozdzielające koncepcje na wyższym poziomie od szczegółów na niższym poziomie.",
                "Klasa bazowa, korzystająca z nazw swoich typów pochodnych, nie traci niezależności."
            ],
            correct: [1, 3]
        },
        {
            question: "Wskaż zdanie poprawne dotyczące TDD.",
            options: [
                "Procedura budowy oprogramowania rozpoczyna się od napisania testu.",
                "Początkowo test może się nie kompilować.",
                "Testy nie występują jako część dokumentacji.",
                "Kod testów nie musi spełniać tych samych standardów jakości, co kod źródłowy."
            ],
            correct: [0, 1]
        },
        {
            question: "Co to znaczy wg TDD, że testy są samo-kontrolowalne?",
            options: [
                "Nie powinno się porównywać plików testowych, żeby określić, czy test się powiódł.",
                "Programista powinien sam poprzez testy manualne kontrolować poprawność kodu.",
                "Wynik testu powinien jednoznacznie wskazywać powodzenie lub niepowodzenie.",
                "Testy powinny się uruchamiać automatycznie."
            ],
            correct: [0, 2]
        },
        {
            question: "Idea „wzorca błędów” podczas testowania polega na tym, że:",
            options: [
                "Problem w kodzie można zdiagnozować poprzez znalezienie wzorca błędów przypadków testowych.",
                "Szczególną uwagę podczas konstruowania testów należy poświęcić warunkom granicznym.",
                "Kod testujący nie utrzymywany zgodnie z tymi samymi standardami jakości, co kod produkcyjny, może być przyczyną problemów.",
                "Trzeba uruchamiać testy automatycznie, bo programista może się pomylić."
            ],
            correct: 0
        },
        {
            question: "Wzorzec BUILD-OPERATE-CHECK dotyczy:",
            options: [
                "Pisania kodu źródłowego.",
                "Pisania kodu testów.",
                "Ciągłej integracji.",
                "Ciągłego wdrażania."
            ],
            correct: 1
        },
        {
            question: "Które zdanie o asumpcji jest poprawne?",
            options: [
                "Nawet jeśli asumpcja zwróci fałsz, to wykonywane są kolejne testy.",
                "Asumpcja to metoda uruchamiana po każdym teście.",
                "Asumpcja to pakiet testów, dotyczący pewnej spójnej funkcjonalności.",
                "Asumpcja to synonim testowanej koncepcji."
            ],
            correct: 0
        },
        {
            question: "Która odpowiedź zawiera poprawną asercję w JUnit?",
            options: [
                "assertEquals(wartość1, wartość2)",
                "assertArrayEquals(tablica1, tablica2)",
                "assertNotSame(obiekt1, obiekt2)",
                "assertThrows(klasaWyjątku, utworzonyObiektWyjątku)"
            ],
            correct: [0, 1, 2]
        },
        {
            question: "Singleton to wzorzec projektowy:",
            options: [
                "Konstrukcyjny.",
                "Strukturalny.",
                "Czynnościowy.",
                "Adaptacyjny."
            ],
            correct: 0
        },
        {
            question: "Testy integracyjne to:",
            options: [
                "Testy sprawdzające poprawność programistyczną współpracy pomiędzy modułami oprogramowania.",
                "Testy sprawdzające, bez wchodzenia w szczegóły, czy jest celowe i możliwe prowadzenie dalszych bardziej szczegółowych testów.",
                "Testy sprawdzające poprawność modułów, które podlegają integracji.",
                "Testy sprawdzające, czy uprzednio wytworzone i przetestowane oprogramowanie nadal działa poprawnie po wprowadzonej zmianie."
            ],
            correct: 0
        },
        {
            question: "Testy użyteczności to:",
            options: [
                "Testy sprawdzające poprawność programistyczną współpracy pomiędzy modułami oprogramowania.",
                "Testy sprawdzające, bez wchodzenia w szczegóły, czy jest celowe i możliwe prowadzenie dalszych bardziej szczegółowych testów.",
                "Testy skupiające się na pomiarze zdolności produktu do zaspokojenia potrzeb jego użytkowników.",
                "Testy sprawdzające, czy uprzednio wytworzone i przetestowane oprogramowanie nadal działa poprawnie po wprowadzonej zmianie."
            ],
            correct: 2
        },
        {
            question: "Ciągła integracja (CI) to:",
            options: [
                "Częste i regularne włączanie bieżących zmian w kodzie do głównego repozytorium.",
                "Regularne generowanie pewnego artefaktu, który może być dostarczony użytkownikom końcowym.",
                "Regularne wdrażanie w środowisku produkcyjnym pewnego artefaktu.",
                "Częste łączenie i usuwanie gałęzi w lokalnym repozytorium kodu."
            ],
            correct: 0
        }
    ]
});

const allQuestions = [];
const categoryRanges = [];

questionGroups.forEach(group => {
    const start = allQuestions.length;
    group.questions.forEach(question => {
        allQuestions.push({...question, category: group.name});
    });
    categoryRanges.push({name: group.name, start, end: allQuestions.length});
});
