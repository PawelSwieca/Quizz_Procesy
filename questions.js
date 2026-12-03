const allQuestions = [
    // Wykład 1 - Adnotacje:
    {
        question: "Czym z punktu widzenia języka Java są adnotacje?",
        options: [
            "Specjalnymi klasami abstrakcyjnymi",
            "Interfejsami pełniącymi rolę metadanych",
            "Komentarzami dokumentacyjnymi ignorowanymi przez kompilator",
            "Typami wyliczeniowymi (enum)"
        ],
        correct: 1
    },
    {
        question: "W jakim pliku umieszcza się adnotację dotyczącą całego pakietu w Javie?",
        options: [
            "module-info.java",
            "package-info.java",
            "pom.xml",
            "annotations.properties"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych miejsc NIE pozwala na dodanie adnotacji?",
        options: [
            "Typ generyczny (np. List<@NotNull>)",
            "Miejsce wywołania metody (np. @MyAnn obiekt.metoda())",
            "Parametr metody oraz zmienna lokalna",
            "Konstruktor oraz pole klasy"
        ],
        correct: 1
    },
    {
        question: "Jakie są trzy główne źródła pochodzenia adnotacji w projektach Java?",
        options: [
            "Wbudowane w JDK, dostarczane przez biblioteki/frameworki oraz własne",
            "Systemowe, sieciowe oraz lokalne",
            "Statyczne, dynamiczne oraz anonimowe",
            "Kompilatora, maszyny wirtualnej (JVM) oraz systemu operacyjnego"
        ],
        correct: 0
    },
    {
        question: "Co oznacza ustawienie widoczności adnotacji na RetentionPolicy.SOURCE?",
        options: [
            "Adnotacja jest dostępna w czasie wykonywania programu przez refleksję",
            "Adnotacja jest zapisywana w bytecode (.class), ale niedostępna w runtime",
            "Adnotacja istnieje wyłącznie w kodzie źródłowym i jest odrzucana podczas kompilacji",
            "Adnotacja jest dziedziczona przez wszystkie klasy potomne"
        ],
        correct: 2
    },
    {
        question: "Która polityka widoczności (RetentionPolicy) pozwala na odczytanie adnotacji w czasie działania programu za pomocą mechanizmu refleksji?",
        options: [
            "RetentionPolicy.SOURCE",
            "RetentionPolicy.CLASS",
            "RetentionPolicy.RUNTIME",
            "RetentionPolicy.REFLECT"
        ],
        correct: 2
    },
    {
        question: "Czym charakteryzuje się RetentionPolicy.CLASS?",
        options: [
            "Adnotacja trafia do kodu źródłowego i pliku skompilowanego (bytecode), ale nie jest ładowana do obiektu java.lang.Class w runtime",
            "Adnotacja jest widoczna tylko dla narzędzia Javadoc",
            "Adnotacja działa wyłącznie na poziomie deklaracji klasy, a nie metod",
            "Jest to jedyna polityka pozwalająca na przekazywanie parametrów do adnotacji"
        ],
        correct: 0
    },
    {
        question: "Do jakiej grupy zadań adnotacji zaliczają się @Override, @Deprecated oraz @SuppressWarnings?",
        options: [
            "Walidacja danych",
            "Sterowanie logiką transakcyjną programu",
            "Informacje i instrukcje dla kompilatora",
            "Generowanie dokumentacji zewnętrznej"
        ],
        correct: 2
    },
    {
        question: "Które z poniższych adnotacji służą do generowania dokumentacji?",
        options: [
            "@Documented, @author, @since",
            "@Getter, @Setter, @Builder",
            "@Autowired, @Component, @Service",
            "@Transactional, @Scheduled"
        ],
        correct: 0
    },
    {
        question: "Który zestaw adnotacji odpowiada za generowanie kodu lub konfiguracji (np. w bibliotekach typu Lombok czy JPA)?",
        options: [
            "@NotNull, @Size, @Email",
            "@Getter, @Setter, @Builder, @Entity, @Table",
            "@Override, @SafeVarargs, @FunctionalInterface",
            "@Scheduled, @Transactional"
        ],
        correct: 1
    },
    {
        question: "Do czego służą adnotacje @Transactional oraz @Scheduled?",
        options: [
            "Do wyłączania ostrzeżeń kompilatora",
            "Do walidacji poprawności adresu e-mail i rozmiaru kolekcji",
            "Do sterowania logiką programu (np. obsługą transakcji i uruchamianiem cyklicznym)",
            "Do oznaczania interfejsów funkcyjnych"
        ],
        correct: 2
    },
    {
        question: "Jaki jest cel wbudowanej w JDK adnotacji @SafeVarargs?",
        options: [
            "Sprawdza, czy metoda poprawnie nadpisuje metodę z nadklasy",
            "Deklaruje brak konfliktów z typami generycznymi w metodach ze zmienną liczbą argumentów (varargs)",
            "Oznacza interfejs jako posiadający dokładnie jedną metodę abstrakcyjną",
            "Wymusza sprawdzenie wartości null dla wszystkich parametrów metody"
        ],
        correct: 1
    },
    {
        question: "Co gwarantuje oznaczenie interfejsu wbudowaną adnotacją @FunctionalInterface?",
        options: [
            "Że interfejs nie posiada żadnych metod",
            "Że interfejs jest serializowalny",
            "Że interfejs jest funkcyjny, czyli posiada dokładnie jedną metodę abstrakcyjną",
            "Że wszystkie metody interfejsu są domyślnie statyczne"
        ],
        correct: 2
    },
    {
        question: "Za pomocą jakiego słowa kluczowego definiuje się własną adnotację w Javie?",
        options: [
            "public annotation Nazwa",
            "public @interface Nazwa",
            "public interface @Nazwa",
            "public meta class Nazwa"
        ],
        correct: 1
    },
    {
        question: "Co określa meta-adnotacja @Target(ElementType.METHOD) umieszczona nad definicją własnej adnotacji?",
        options: [
            "Jak długo adnotacja ma być przechowywana w pamięci",
            "Że adnotację można stosować wyłącznie do metod",
            "Domyślną wartość parametru adnotacji",
            "Że metoda z tą adnotacją musi być statyczna"
        ],
        correct: 1
    },
    {
        question: "Jak w definicji własnej adnotacji ustawia się domyślną wartość parametru (np. howManyTimes równego 3)?",
        options: [
            "int howManyTimes = 3;",
            "int howManyTimes() default 3;",
            "@Default(3) int howManyTimes();",
            "default int howManyTimes() { return 3; }"
        ],
        correct: 1
    },
    {
        question: "Gdzie definiuje się logikę (zachowanie), jakie ma wywołać obecność własnej adnotacji na metodzie?",
        options: [
            "Wewnątrz pliku definicji samej adnotacji (@interface)",
            "W kodzie przetwarzającym adnotację (np. wewnątrz metody lub zewnętrznego procesora) przy użyciu mechanizmu refleksji",
            "W pliku konfiguracyjnym kompilatora javac",
            "Adnotacje w Javie nie mogą wpływać na logikę wykonywania programu"
        ],
        correct: 1
    },
    {
        question: "Jakie klasy z pakietu java.lang.reflect są potrzebne, aby w czasie wykonania odczytać adnotację przypiętą do metody?",
        options: [
            "Class oraz Method (np. metoda getMethod() i getAnnotation())",
            "AnnotationReader oraz Scanner",
            "Compiler oraz BytecodeParser",
            "Object oraz Interface"
        ],
        correct: 0
    },
    {
        question: "Czy ta sama adnotacja (np. @RepeatYourself) może wywoływać różne zachowania w zależności od tego, do której metody zostanie dopięta?",
        options: [
            "Nie, zachowanie adnotacji jest na stałe wpisane w jej definicję",
            "Tak, ponieważ sama adnotacja to tylko metadane, a sposób reakcji na nią zależy od logiki kodu odczytującego ją dla danej metody",
            "Tak, ale tylko wtedy, gdy dziedziczy po klasie AbstractAnnotation",
            "Nie, kompilator zabrania używania jednej adnotacji w dwóch różnych klasach"
        ],
        correct: 1
    },
    {
        question: "Czy adnotacja jest bytem samodzielnym i czy jej parametry można dynamicznie zmieniać w trakcie działania programu (w miejscu wywołania metody)?",
        options: [
            "Tak, adnotacje działają jak samodzielne obiekty i ich parametry podaje się przy wywołaniu metody",
            "Nie, adnotacja nie jest samodzielna, a jej użycie oraz wartości parametrów są ustalane na etapie kodowania (w miejscu deklaracji)",
            "Adnotacja nie jest samodzielna, ale jej parametry można modyfikować w locie w miejscu wywołania metody",
            "Adnotacja jest samodzielnym wątkiem uruchamianym równolegle z metodą"
        ],
        correct: 1
    },

    // Wykład 2 - Strumienie:
    {
        question: "Czym jest strumień (Stream) w języku Java?",
        options: [
            "Kolekcją przechowującą elementy w pamięci",
            "Abstrakcją przetwarzania elementów sekwencji w sposób deklaratywny",
            "Rodzajem pętli służącej do imperatywnego iterowania po tablicach",
            "Strukturą danych umożliwiającą bezpośrednią modyfikację źródła"
        ],
        correct: 1
    },
    {
        question: "Co oznacza deklaratywny charakter przetwarzania strumieniowego?",
        options: [
            "Określamy krok po kroku, jak algorytm ma wykonać zadanie",
            "Określamy co ma być zrobione, a nie jak",
            "Wymaga ręcznego zarządzania indeksami tablicy",
            "Wymusza natychmiastowe wykonanie każdej operacji w momencie jej wywołania"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych stwierdzeń NIE opisuje właściwości strumieni w Javie?",
        options: [
            "Strumienie są jednorazowe",
            "Elementy źródła nie są kasowane podczas przetwarzania",
            "Do otwartego strumienia można w dowolnym momencie wstawiać nowe elementy",
            "Strumienie są leniwe (operacje pośrednie nie wykonują się od razu)"
        ],
        correct: 2
    },
    {
        question: "Jaką metodą można najprościej uzyskać strumień równoległy z kolekcji?",
        options: [
            ".asyncStream()",
            ".parallelStream()",
            ".multiThreadStream()",
            ".concurrent()"
        ],
        correct: 1
    },
    {
        question: "Jakie elementy mogą znajdować się w standardowym strumieniu Stream<T>?",
        options: [
            "Wyłącznie typy proste (int, double, boolean)",
            "Dowolne wymieszane typy obiektowe w ramach jednego strumienia",
            "Jednorodne typy obiektowe (np. klasy, interfejsy, rekordy, tablice, kolekcje, inne strumienie)",
            "Wyłącznie klasy implementujące interfejs Comparable"
        ],
        correct: 2
    },
    {
        question: "Jakie 3 specjalne strumienie dla typów prostych (bez narzutu boxingu) istnieją w pakiecie java.util.stream?",
        options: [
            "ByteStream, ShortStream, IntStream",
            "IntStream, LongStream, DoubleStream",
            "FloatStream, DoubleStream, BooleanStream",
            "CharStream, IntStream, BigDecimalStream"
        ],
        correct: 1
    },
    {
        question: "Które dodatkowe operacje są dostępne w strumieniach specjalnych (np. IntStream), a nie ma ich w zwykłym Stream<T>?",
        options: [
            "filter, map, collect",
            "sum, average, range, rangeClosed, boxed",
            "distinct, sorted, limit",
            "allMatch, anyMatch, noneMatch"
        ],
        correct: 1
    },
    {
        question: "Jak działa metoda Stream.empty()?",
        options: [
            "Usuwa wszystkie elementy z kolekcji źródłowej",
            "Zwraca strumień zawierający jeden element o wartości null",
            "Tworzy pusty strumień, który przy użyciu od razu się kończy",
            "Rzuca wyjątek NullPointerException"
        ],
        correct: 2
    },
    {
        question: "Jaka jest różnica między IntStream.range(1, 5) a IntStream.rangeClosed(1, 5)?",
        options: [
            "range generuje liczby 1, 2, 3, 4, a rangeClosed generuje 1, 2, 3, 4, 5",
            "range generuje liczby 0, 1, 2, 3, 4, a rangeClosed 1, 2, 3, 4",
            "range tworzy strumień sekwencyjny, a rangeClosed strumień równoległy",
            "rangeClosed zwraca Stream<Integer>, a range zwraca IntStream"
        ],
        correct: 0
    },
    {
        question: "Co zwróci wywołanie Arrays.stream(new int[]{1, 2, 3, 4, 5}, 1, 4)?",
        options: [
            "Strumień z elementami: 1, 2, 3, 4",
            "Strumień z elementami: 2, 3, 4",
            "Strumień z elementami: 2, 3, 4, 5",
            "Strumień z elementami: 1, 2, 3"
        ],
        correct: 1
    },
    {
        question: "Która metoda klasy Files pozwala utworzyć strumień wierszy (Stream<String>) z pliku tekstowego?",
        options: [
            "Files.readLines()",
            "Files.lines()",
            "Files.newInputStream()",
            "Files.streamRows()"
        ],
        correct: 1
    },
    {
        question: "Czym różni się łączenie strumieni za pomocą concat od metody flatMap?",
        options: [
            "concat łączy dwa osobne strumienie w jeden, a flatMap spłaszcza strukturę zagnieżdżoną (np. strumień list w jeden strumień elementów)",
            "flatMap łączy tylko strumienie liczbowe, a concat tylko tekstowe",
            "concat jest operacją terminalną, a flatMap operacją pośrednią",
            "flatMap usuwa duplikaty podczas łączenia, a concat tego nie robi"
        ],
        correct: 0
    },
    {
        question: "Czym charakteryzują się operacje pośrednie (intermediate) na strumieniach?",
        options: [
            "Zwracają pojedynczą wartość (np. liczbę lub kolekcję) i zamykają strumień",
            "Zwracają nowy strumień i umożliwiają budowanie łańcucha przetwarzania",
            "Modyfikują bezpośrednio kolekcję źródłową",
            "Wykonują się natychmiast w momencie wywołania"
        ],
        correct: 1
    },
    {
        question: "Który z poniższych zestawów zawiera WYŁĄCZNIE operacje terminalne?",
        options: [
            "filter, map, sorted",
            "distinct, limit, skip, takeWhile",
            "allMatch, findFirst, count, reduce, collect",
            "flatMap, peek, count, max"
        ],
        correct: 2
    },
    {
        question: "Jakie metody klasy własnej muszą być poprawnie nadpisane, aby operacja distinct() działała na jej obiektach?",
        options: [
            "compareTo() oraz toString()",
            "equals() oraz hashCode()",
            "clone() oraz finalize()",
            "sort() oraz match()"
        ],
        correct: 1
    },
    {
        question: "Jaki wynik da wykonanie: List.of(1, 2, 3, 4, 5, 1, 2).stream().takeWhile(n -> n < 5).collect(Collectors.toList())?",
        options: [
            "[1, 2, 3, 4, 1, 2]",
            "[1, 2, 3, 4]",
            "[5]",
            "[1, 2, 3, 4, 5]"
        ],
        correct: 1
    },
    {
        question: "Co robi zapis .map(Person::new) na strumieniu obiektów typu String?",
        options: [
            "Sortuje obiekty klasy Person alfabetycznie",
            "Filtruje ze strumienia tylko obiekty będące instancją klasy Person",
            "Przekształca każdy napis w nowy obiekt klasy Person przy użyciu referencji do konstruktora",
            "Zlicza liczbę utworzonych obiektów klasy Person"
        ],
        correct: 2
    },
    {
        question: "Jakie typy zwracają operacje terminalne count() oraz min() / max() na strumieniu Stream&lt;T>?",
        options: [
            "count() zwraca int, a min() / max() zwracają T",
            "count() zwraca long, a min() / max() zwracają Optional&lt;T>",
            "Obie operacje zwracają Optional&lt;Long>",
            "count() zwraca long, a min() / max() zwracają T (lub null gdy strumień jest pusty)"
        ],
        correct: 1
    },
    {
        question: "Dlaczego wywołanie .reduce((p1, p2) -> p1.age > p2.age ? p1 : p2) bez pierwszego argumentu zwraca Optional&lt;Person>?",
        options: [
            "Ponieważ operacja reduce zawsze zwraca Optional niezależnie od argumentów",
            "Ponieważ nie podano wartości początkowej (identity), więc dla pustego strumienia wynik może nie istnieć",
            "Ponieważ klasa Person nie implementuje interfejsu Comparable",
            "Ponieważ wyrażenie lambda może zwrócić wartość null"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych zagadnień zalicza się do WAD przetwarzania strumieniowego w Javie?",
        options: [
            "Brak wsparcia dla programowania funkcyjnego",
            "Brak możliwości użycia instrukcji break i continue oraz trudniejsze debugowanie wewnątrz łańcucha",
            "Brak możliwości przetwarzania równoległego",
            "Konieczność każdorazowego ręcznego usuwania danych tymczasowych ze źródła"
        ],
        correct: 1
    },

    // Wykład 3 - XML:

    {
        question: "Jaki język stanowi bezpośredniego przodka dla HTML oraz XML (zdefiniowany jako norma ISO 8879 w 1986 roku)?",
        options: [
            "GML (Generalized Markup Language)",
            "SGML (Standard Generalized Markup Language)",
            "XHTML",
            "YAML"
        ],
        correct: 1
    },
    {
        question: "Czym charakteryzuje się XML w porównaniu do HTML?",
        options: [
            "Posiada luźną walidację i z góry zdefiniowane znaczniki do opisu stron WWW",
            "Służy do opisu struktury i wartości dowolnych danych, posiada rygorystyczną walidację oraz umożliwia definiowanie własnych przestrzeni nazw",
            "Jest przeznaczony wyłącznie do definiowania arkuszy stylów dla stron internetowych",
            "Nie pozwala na zagnieżdżanie elementów w strukturze drzewa"
        ],
        correct: 1
    },
    {
        question: "Który z poniższych formatów NIE jest językiem opartym na składni XML?",
        options: [
            "SVG (grafika wektorowa)",
            "GPX (dane GPS)",
            "TOML (definicja konfiguracji)",
            "MathML (wzory matematyczne)"
        ],
        correct: 2
    },
    {
        question: "Jak wygląda poprawna deklaracja rozpoczynająca dokument XML?",
        options: [
            "&lt;!DOCTYPE xml version=\"1.0\"&gt;",
            "&lt;?xml version=\"1.0\" encoding=\"UTF-8\"?&gt;",
            "&lt;xml version=\"1.0\" encoding=\"UTF-8\"&gt;",
            "&lt;!-- xml version=\"1.0\" --&gt;"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych twierdzeń o budowie pliku XML jest FAŁSZYWE?",
        options: [
            "Dokument XML zawsze posiada dokładnie jeden element główny (root element)",
            "Kolejne elementy tworzą strukturę drzewa poprzez zagnieżdżenia",
            "Standard XML narzuca ścisłą listę dozwolonych nazw elementów (takich jak body, div, p)",
            "Domyślnym kodowaniem znaków w XML jest UTF-8 (obsługiwane jest również UTF-16)"
        ],
        correct: 2
    },
    {
        question: "Do czego służy plik schematu XML (XSD) oraz predefiniowana przestrzeń nazw XMLSchema?",
        options: [
            "Do definiowania wyglądu i kolorów czcionek podczas wyświetlania pliku XML w przeglądarce",
            "Do definiowania dozwolonych nazw elementów, ich typów oraz struktury dokumentu w zależności od dziedziny",
            "Do kompresji dużych plików XML przed przesłaniem ich przez sieć",
            "Do automatycznego tłumaczenia dokumentów XML na format JSON"
        ],
        correct: 1
    },
    {
        question: "Co oznacza zapis minOccurs=\"0\" w definicji elementu wewnątrz schematu XSD (np. dla elementu comment)?",
        options: [
            "Element może wystąpić w dokumencie XML nieskończenie wiele razy",
            "Element jest zabroniony i jego użycie spowoduje błąd walidacji",
            "Element jest opcjonalny i nie musi pojawić się w dokumencie XML",
            "Wartość tekstowa elementu musi mieć długość równą zero"
        ],
        correct: 2
    },
    {
        question: "Jak w kontekście przetwarzania XML nazywa się proces mapowania obiektów Javy na dokument XML oraz odwrotnie?",
        options: [
            "Parsowanie i walidacja",
            "Marshalling (obiekt -&gt; XML) oraz Unmarshalling (XML -&gt; obiekt)",
            "Kompilacja i dekompilacja",
            "Normalizacja i indeksowanie"
        ],
        correct: 1
    },
    {
        question: "Która z poniższych bibliotek lub technologii w Javie NIE wchodzi w skład standardowego JDK?",
        options: [
            "DOM (Document Object Model)",
            "SAX",
            "StAX (Streaming API for XML)",
            "JAXB (Jakarta XML Binding)"
        ],
        correct: 3
    },
    {
        question: "Jak działa parser DOM (Document Object Model) w Javie?",
        options: [
            "Przetwarza plik strumieniowo zdarzenie po zdarzeniu, nie ładując go do pamięci",
            "Wczytuje cały plik XML do pamięci jako drzewo węzłów reprezentowane przez obiekt Document",
            "Automatycznie mapuje znaczniki XML na pola klas przy użyciu adnotacji @XmlElement",
            "Służy wyłącznie do zapisywania plików XML bez możliwości ich odczytu"
        ],
        correct: 1
    },
    {
        question: "Która klasa z pakietu javax.xml.transform umożliwia zapisanie obiektu DOM (Document) do pliku XML?",
        options: [
            "DocumentBuilder",
            "XMLStreamWriter",
            "Transformer",
            "Marshaller"
        ],
        correct: 2
    },
    {
        question: "Jaką główną zaletę ma API StAX (Streaming API for XML) w porównaniu do DOM?",
        options: [
            "Pozwala na swobodne poruszanie się w przód i w tył po całym drzewie dokumentu w pamięci",
            "Nie ładuje całego pliku XML do pamięci, lecz przetwarza go strumieniowo reagując na zdarzenia",
            "Nie wymaga zamykania strumienia po zakończeniu odczytu",
            "Automatycznie waliduje plik ze schematem XSD bez dodatkowego kodu"
        ],
        correct: 1
    },
    {
        question: "Które ze zdarzeń w StAX oznacza zawartość tekstową znajdującą się pomiędzy otwierającym a zamykającym znacznikiem?",
        options: [
            "START_ELEMENT",
            "CHARACTERS",
            "ENTITY_REFERENCE",
            "PROCESSING_INSTRUCTION"
        ],
        correct: 1
    },
    {
        question: "Co reprezentuje zdarzenie CDATA w parserach XML (np. StAX)?",
        options: [
            "Komentarz dodany przez programistę wewnątrz pliku XML",
            "Sekcję danych tekstowych, która nie jest interpretowana przez parser jako znaczniki XML",
            "Nagłówek deklarujący wersję i kodowanie dokumentu",
            "Białe znaki służące do formatowania wcięć w pliku"
        ],
        correct: 1
    },
    {
        question: "Która adnotacja JAXB służy do oznaczenia klasy Javy odpowiadającej głównemu elementowi dokumentu XML?",
        options: [
            "@XmlElement",
            "@XmlRootElement",
            "@XmlAttribute",
            "@XmlType"
        ],
        correct: 1
    },
    {
        question: "Do czego w bibliotece JAXB służy adnotacja @XmlType?",
        options: [
            "Pozwala kontrolować kolejność elementów XML podczas serializacji",
            "Mapuje pole klasy na atrybut wewnątrz znacznika XML",
            "Wymusza utworzenie konstruktora bezparametrowego",
            "Wskazuje ścieżkę do pliku schematu XSD"
        ],
        correct: 0
    },
    {
        question: "Jaki warunek musi spełniać klasa modelu danych w Javie, aby biblioteka JAXB mogła utworzyć jej instancję podczas operacji unmarshalling?",
        options: [
            "Musi implementować interfejs Serializable",
            "Musi posiadać publiczny konstruktor bezparametrowy",
            "Wszystkie jej pola muszą być oznaczone jako public final",
            "Musi dziedziczyć po klasie JAXBContext"
        ],
        correct: 1
    },
    {
        question: "Co się stanie w JAXB, jeśli zamiast pól klasy umieścimy adnotacje (np. @XmlElement) nad getterami i setterami?",
        options: [
            "JAXB zgłosi wyjątek kompilacji, ponieważ adnotacje można stosować tylko na polach",
            "Podczas przetwarzania uruchamiane będą te gettery i settery, co pozwala dodać w nich dodatkową logikę (np. kodowanie/dekodowanie)",
            "Adnotacje zostaną całkowicie zignorowane podczas tworzenia pliku XML",
            "Pola zostaną zmapowane jako atrybuty zamiast osobnych elementów"
        ],
        correct: 1
    },
    {
        question: "Który obiekt w JAXB odpowiada bezpośrednio za konwersję pliku XML na obiekt klasy Java?",
        options: [
            "Marshaller",
            "Unmarshaller",
            "DocumentBuilder",
            "Validator"
        ],
        correct: 1
    },
    {
        question: "Jaki wyjątek jest rzucany przez metodę validator.validate(...) z pakietu javax.xml.validation, gdy plik XML jest niezgodny ze schematem XSD?",
        options: [
            "IOException",
            "SAXException",
            "JAXBException",
            "XMLStreamException"
        ],
        correct: 1
    },


    // Wykład 4 - TCP/IP:
    {
        question: "Który pakiet w JDK zawiera klasy i interfejsy niskiego poziomu do obsługi protokołów TCP, UDP, HTTP, DNS oraz URL?",
        options: [
            "java.net",
            "javax.net",
            "java.net.http",
            "javax.websocket"
        ],
        correct: 0
    },
    {
        question: "Do czego służy pakiet java.net.http w JDK?",
        options: [
            "Wyłącznie do obsługi klasycznych gniazd TCP i UDP",
            "Do obsługi protokołów HTTP, HTTP/2 oraz klienta WebSocket",
            "Do tworzenia serwerów WebSocket wewnątrz kontenerów takich jak Tomcat",
            "Do konfiguracji fabryk bezpiecznych gniazd SSL/TLS"
        ],
        correct: 1
    },
    {
        question: "Która para klas z pakietu java.net jest przeznaczona do bezpołączeniowej komunikacji UDP?",
        options: [
            "Socket i ServerSocket",
            "DatagramSocket i DatagramPacket",
            "InetAddress i InetSocketAddress",
            "URL i URLConnection"
        ],
        correct: 1
    },
    {
        question: "Co reprezentują klasy InetAddress oraz InetSocketAddress z pakietu java.net?",
        options: [
            "Strumienie wejścia i wyjścia dla połączeń sieciowych",
            "Adresy IP oraz pary adres IP + numer portu",
            "Informacje o fizycznych interfejsach sieciowych lokalnej maszyny",
            "Połączenia realizowane za pośrednictwem serwerów proxy"
        ],
        correct: 1
    },
    {
        question: "Jaka jest rola klas SSLSocketFactory oraz SSLServerSocketFactory z pakietu javax.net.ssl?",
        options: [
            "Tworzenie zwykłych gniazd TCP z podstawowym filtrowaniem połączeń",
            "Tworzenie bezpiecznych gniazd klienta oraz serwera wykorzystujących SSL/TLS",
            "Analiza i budowa identyfikatorów URI oraz adresów URL",
            "Obsługa komunikacji multicastowej w sieci lokalnej"
        ],
        correct: 1
    },
    {
        question: "Jaka jest główna zaleta wykorzystania pakietu java.nio w komunikacji sieciowej?",
        options: [
            "Automatyczne szyfrowanie wszystkich przesyłanych danych",
            "Wydajne, nieblokujące operacje wejścia/wyjścia (I/O) oparte na kanałach i buforach",
            "Brak konieczności określania numerów portów podczas nawiązywania połączenia",
            "Wbudowana obsługa protokołu FTP bez użycia dodatkowych bibliotek"
        ],
        correct: 1
    },
    {
        question: "Który podpakiet java.nio odpowiada za nieblokujące operacje I/O dla sieci i plików?",
        options: [
            "java.nio.file",
            "java.nio.charset",
            "java.nio.channels",
            "java.nio.buffer"
        ],
        correct: 2
    },
    {
        question: "Jaką funkcję pełni klasa ByteBuffer w sieciowych zastosowaniach java.nio?",
        options: [
            "Nasłuchuje na przychodzące połączenia TCP od klientów",
            "Przechowuje dane odczytywane i zapisywane przez kanały sieciowe, umożliwiając manipulację bajtami",
            "Zarządza wieloma kanałami sieciowymi w ramach jednego wątku",
            "Tłumaczy nazwy domenowe DNS na adresy IP"
        ],
        correct: 1
    },
    {
        question: "Czym charakteryzuje się interfejs Channel (np. SocketChannel) w pakiecie java.nio.channels?",
        options: [
            "Jest jednokierunkowym odpowiednikiem tradycyjnego strumienia",
            "Jest dwukierunkowym odpowiednikiem strumienia i może działać w trybie nieblokującym",
            "Pozwala na obsługę tylko jednego połączenia na cały proces aplikacji",
            "Służy wyłącznie do lokalnej komunikacji między wątkami (zamiast Pipe)"
        ],
        correct: 1
    },
    {
        question: "Która klasa z pakietu java.nio.channels jest odpowiednikiem klasy ServerSocket z java.net?",
        options: [
            "SocketChannel",
            "ServerSocketChannel",
            "DatagramChannel",
            "FileChannel"
        ],
        correct: 1
    },
    {
        question: "Do czego służy klasa Selector w pakiecie java.nio.channels?",
        options: [
            "Do wyboru najlepszego interfejsu sieciowego na lokalnej maszynie",
            "Do multiplexingu, czyli obsługi wielu kanałów sieciowych za pomocą jednego wątku",
            "Do filtrowania pakietów UDP na podstawie adresu źródłowego",
            "Do automatycznego zamykania nieaktywnych połączeń TCP"
        ],
        correct: 1
    },
    {
        question: "Które metody klasy FileChannel umożliwiają wydajne przesyłanie dużych plików przez sieć z wykorzystaniem mapowania pamięci?",
        options: [
            "read() i write()",
            "flip() i clear()",
            "transferTo() i transferFrom()",
            "bind() i accept()"
        ],
        correct: 2
    },
    {
        question: "W jaki sposób przydzielany jest numer portu dla gniazda połączeniowego (Socket) po nawiązaniu połączenia przez klienta?",
        options: [
            "Zawsze jest identyczny jak port gniazda nasłuchującego ServerSocket",
            "Jest nadawany automatycznie przez system operacyjny hosta z zakresu 1024–65535",
            "Musi zostać wpisany ręcznie przez użytkownika w konsoli",
            "Jest losowany z zakresu portów dobrze znanych (0–1023)"
        ],
        correct: 1
    },
    {
        question: "Jaka jest prawidłowa kolejność kroków podczas nawiązywania komunikacji klient-serwer w TCP/IP?",
        options: [
            "Klient nawiązuje połączenie -> Serwer otwiera ServerSocket -> Serwer akceptuje połączenie",
            "Serwer otwiera gniazdo nasłuchujące -> Klient nawiązuje połączenie -> Serwer akceptuje i tworzy gniazdo połączeniowe -> Wymiana danych",
            "Serwer tworzy gniazdo połączeniowe -> Klient otwiera ServerSocket -> Wymiana danych",
            "Klient i serwer jednocześnie otwierają gniazda połączeniowe bez fazy nasłuchiwania"
        ],
        correct: 1
    },
    {
        question: "Który stan połączenia TCP/IP występuje wyłącznie po stronie serwera oczekującego na połączenia?",
        options: [
            "SYN_SENT",
            "LISTEN",
            "ESTABLISHED",
            "CLOSING"
        ],
        correct: 1
    },
    {
        question: "Co oznacza stan połączenia SYN_SENT w protokole TCP/IP?",
        options: [
            "Połączenie zostało poprawnie nawiązane i trwa wymiana danych",
            "Klient wysłał żądanie połączenia i czeka na jego akceptację przez serwer",
            "Serwer odebrał żądanie i wysłał potwierdzenie akceptacji",
            "Obie strony jednocześnie wysłały żądanie zakończenia połączenia"
        ],
        correct: 1
    },
    {
        question: "Co oznaczają stany FIN_WAIT_1 oraz CLOSING w cyklu życia gniazda TCP/IP?",
        options: [
            "Etapy nawiązywania połączenia (three-way handshake)",
            "Etapy zamykania połączenia (jednostronne lub obustronne żądanie zakończenia)",
            "Błędy transmisji wynikające z przekroczenia czasu oczekiwania (timeout)",
            "Oczekiwanie na przydzielenie wolnego portu przez system operacyjny"
        ],
        correct: 1
    },
    {
        question: "Jaką rolę pełni metoda server.accept() w klasie ServerSocket?",
        options: [
            "Otwiera gniazdo nasłuchujące na wybranym porcie",
            "Blokuje wątek w oczekiwaniu na klienta, a po jego zgłoszeniu akceptuje połączenie i zwraca obiekt Socket",
            "Zamyka wszystkie aktywne połączenia z klientami",
            "Odczytuje pojedynczy bajt danych przesłany przez klienta"
        ],
        correct: 1
    },
    {
        question: "Dlaczego w przykładzie z użyciem java.nio (NioDoubleServer) wywoływana jest metoda buffer.flip() po operacji clientChannel.read(buffer)?",
        options: [
            "Aby wyczyścić zawartość bufora przed kolejnym odczytem",
            "Aby przełączyć bufor z trybu zapisu (do którego pisał kanał) w tryb odczytu (z którego pobieramy dane)",
            "Aby zamknąć kanał komunikacyjny z klientem",
            "Aby podwoić wartość liczby zapisanej w buforze"
        ],
        correct: 1
    },
    {
        question: "Jaki błąd logiczny znajduje się w kodzie serwera SimpleDoubleServer na slajdzie 16 (byte response = (byte) (2 * number); out.write(2 * response);)?",
        options: [
            "Serwer zamiast podwoić otrzymaną liczbę (pomnożyć przez 2), mnoży ją w sumie przez 4",
            "Metoda out.write() nie przyjmuje argumentów liczbowych",
            "Gniazdo serwera jest zamykane przed wysłaniem odpowiedzi do klienta",
            "Klasa ServerSocket nie posiada metody getInputStream()"
        ],
        correct: 0
    },

    // Wykład 5 - lombok:

    {
        question: "Czym jest tzw. „boilerplate code” w języku Java?",
        options: [
            "Kod odpowiedzialny wyłącznie za komunikację z bazą danych",
            "Powtarzalny kod techniczny, który trzeba pisać wielokrotnie w niemal niezmienionej formie i który nie wnosi nowej logiki biznesowej",
            "Bajtowy kod wyjściowy generowany przez kompilator javac w plikach .class",
            "Specjalny rodzaj komentarzy służących do generowania dokumentacji Javadoc"
        ],
        correct: 1
    },
    {
        question: "Który interfejs programistyczny (wprowadzony w Java 6) wykorzystuje Lombok do przetwarzania adnotacji przed kompilacją?",
        options: [
            "Java Reflection API",
            "Annotation Processing API (JSR 269) – javax.annotation.processing.Processor",
            "Java Management Extensions (JMX)",
            "Java Native Interface (JNI)"
        ],
        correct: 1
    },
    {
        question: "Gdzie w projekcie muszą być zarejestrowane procesory adnotacji, aby kompilator javac je uruchomił?",
        options: [
            "W pliku pom.xml lub build.gradle w sekcji plugins",
            "W pliku META-INF/services/javax.annotation.processing.Processor",
            "Bezpośrednio w zmiennej środowiskowej CLASSPATH",
            "W pliku module-info.java za pomocą dyrektywy exports"
        ],
        correct: 1
    },
    {
        question: "W jaki sposób procesor Lombok dodaje nowe metody i konstruktory do klasy?",
        options: [
            "Dopisywuje odpowiedni kod źródłowy bezpośrednio do plików .java przed kompilacją",
            "Modyfikuje wewnętrzną reprezentację abstrakcyjnego drzewa składniowego (AST) kompilatora i przekazuje ją z powrotem do wygenerowania bajtkodu .class",
            "Generuje podklasy dziedziczące po klasach z adnotacjami w czasie uruchamiania aplikacji (runtime)",
            "Wykorzystuje mechanizm dynamicznego proxy podczas działania maszyny wirtualnej JVM"
        ],
        correct: 1
    },
    {
        question: "Jaki jest zakres widoczności (RetentionPolicy) adnotacji dostarczanych przez bibliotekę Lombok?",
        options: [
            "RetentionPolicy.RUNTIME",
            "RetentionPolicy.CLASS",
            "RetentionPolicy.SOURCE (po wstrzyknięciu metod Lombok usuwa własne adnotacje)",
            "RetentionPolicy.COMPILER"
        ],
        correct: 2
    },
    {
        question: "Co jest wymagane, aby środowiska IDE (takie jak IntelliJ IDEA czy Eclipse) poprawnie rozpoznawały metody wygenerowane przez Lombok?",
        options: [
            "Ręczne uruchamianie kompilacji po każdej zmianie w kodzie",
            "Zainstalowanie odpowiedniego pluginu Lombok w IDE",
            "Zmiana rozszerzenia plików źródłowych z .java na .lombok",
            "Ustawienie poziomu zgodności kompilatora na Java 6"
        ],
        correct: 1
    },
    {
        question: "Jaki jest domyślny poziom dostępu dla metod generowanych przez adnotacje @Getter oraz @Setter?",
        options: [
            "AccessLevel.PRIVATE",
            "AccessLevel.PROTECTED",
            "AccessLevel.PACKAGE",
            "AccessLevel.PUBLIC"
        ],
        correct: 3
    },
    {
        question: "Które pola klasy zostaną uwzględnione jako parametry w konstruktorze wygenerowanym przez adnotację @RequiredArgsConstructor?",
        options: [
            "Wszystkie pola prywatne klasy niezależnie od ich modyfikatorów",
            "Tylko pola oznaczone jako final oraz pola posiadające adnotację @NonNull",
            "Wyłącznie pola typów prostych (np. int, boolean)",
            "Żadne – ta adnotacja generuje zawsze konstruktor bezargumentowy"
        ],
        correct: 1
    },
    {
        question: "W jaki sposób można wykluczyć wybrane pole (np. age) z metody generowanej przez adnotację @ToString?",
        options: [
            "@ToString(ignore = \"age\")",
            "@ToString(exclude = \"age\")",
            "@ToString(skip = \"age\")",
            "@ToString(without = \"age\")"
        ],
        correct: 1
    },
    {
        question: "Co sprawia parametr callSuper = true w adnotacji @ToString?",
        options: [
            "Wymusza wywołanie konstruktora klasy nadrzędnej",
            "Dołącza do wyniku wynik wywołania metody toString() z klasy bazowej",
            "Powoduje, że metoda toString() staje się statyczna",
            "Ignoruje wszystkie pola zdefiniowane w bieżącej klasie"
        ],
        correct: 1
    },
    {
        question: "Z jakich adnotacji składa się zbiorcza adnotacja @Data według materiałów z wykładu?",
        options: [
            "@Getter, @Setter, @NoArgsConstructor, @Builder",
            "@Getter, @Setter, @ToString, @RequiredArgsConstructor (oraz metod porównujących)",
            "@Value, @AllArgsConstructor, @Slf4j",
            "@Getter, @EqualsAndHashCode, @SneakyThrows"
        ],
        correct: 1
    },
    {
        question: "Czym różni się adnotacja @Value od adnotacji @Data?",
        options: [
            "@Value generuje wyłącznie settery bez getterów",
            "@Value tworzy klasy niemutowalne (klasa jest final, wszystkie pola są private final, brak setterów)",
            "@Value służy wyłącznie do oznaczania metod zwracających wartości prymitywne",
            "@Value wymaga jawnego zdefiniowania konstruktora bezargumentowego"
        ],
        correct: 1
    },
    {
        question: "Który parametr adnotacji @Builder dodaje do klasy metodę pozwalającą utworzyć obiekt buildera na podstawie istniejącej instancji obiektu?",
        options: [
            "builderClassName",
            "builderMethodName",
            "buildMethodName",
            "toBuilder = true"
        ],
        correct: 3
    },
    {
        question: "Jak działa adnotacja @NonNull umieszczona przy parametrze metody?",
        options: [
            "Automatycznie zamienia wartość null na pusty ciąg znaków lub wartość domyślną",
            "Generuje instrukcję warunkową sprawdzającą, czy argument jest null i w razie potrzeby rzuca NullPointerException",
            "Powoduje błąd kompilacji, jeśli do metody zostanie przekazany null",
            "Ignoruje wywołanie metody, gdy przekazany parametr ma wartość null"
        ],
        correct: 1
    },
    {
        question: "Jakie jest główne działanie adnotacji @SneakyThrows?",
        options: [
            "Całkowicie tłumi i ignoruje wszystkie wyjątki występujące wewnątrz metody",
            "Generuje kod przechwytujący wyjątek i przerzucający go dalej bez konieczności deklarowania klauzuli throws w sygnaturze metody",
            "Zamienia każdy wyjątek na błąd krytyczny maszyny wirtualnej (Error)",
            "Loguje treść wyjątku na konsolę zamiast przerywać działanie programu"
        ],
        correct: 1
    },
    {
        question: "W jakich sytuacjach, według wykładu, szczególnie przydaje się adnotacja @SneakyThrows?",
        options: [
            "Przy tworzeniu interfejsów graficznych w Swing",
            "W testach jednostkowych, przy użyciu refleksji oraz w wyrażeniach lambda (gdzie throws jest niedozwolone)",
            "Wyłącznie podczas konfiguracji połączeń sieciowych UDP",
            "Do automatycznego zamykania strumieni plikowych zamiast try-with-resources"
        ],
        correct: 1
    },
    {
        question: "Do czego służy adnotacja @CleanUp (zapisana na slajdzie jako @CleanUP)?",
        options: [
            "Usuwa nieużywane importy z pliku źródłowego podczas kompilacji",
            "Automatycznie wywołuje wskazaną metodę czyszczącą (np. close()) po zakończeniu użycia obiektu",
            "Czyści pamięć podręczną procesora adnotacji przed kolejną rundą kompilacji",
            "Resetuje wartości wszystkich pól obiektu do wartości domyślnych"
        ],
        correct: 1
    },
    {
        question: "Co jest wymienione na wykładzie jako jedna z wad korzystania z biblioteki Lombok?",
        options: [
            "Znaczne spowolnienie działania aplikacji w czasie rzeczywistym (runtime)",
            "Kłopotliwe debugowanie (wygenerowany kod istnieje tylko w bytecode, a nie w źródłach) oraz uzależnienie od zewnętrznej biblioteki",
            "Brak wsparcia dla narzędzia budowania Gradle",
            "Brak możliwości tworzenia konstruktorów z argumentami"
        ],
        correct: 1
    },
    {
        question: "Od której wersji języka Java wprowadzono wbudowany typ record stanowiący natywną alternatywę dla prostych klas danych?",
        options: [
            "Java 8",
            "Java 11",
            "Java 16",
            "Java 21"
        ],
        correct: 2
    },
    {
        question: "W jakiej formie nazywane są metody dostępowe (gettery) generowane automatycznie dla typu record User(String name, int age)?",
        options: [
            "getName() oraz getAge()",
            "name() oraz age()",
            "readName() oraz readAge()",
            "fetchName() oraz fetchAge()"
        ],
        correct: 1
    },


    // Wykład 6 - JUnit:

    {
        question: "Które z poniższych narzędzi specjalizuje się w tworzeniu obiektów zastępczych (mocków) i może działać jako rozszerzenie JUnit?",
        options: [
            "AssertJ",
            "Mockito",
            "Spock",
            "TestNG"
        ],
        correct: 1
    },
    {
        question: "Który moduł JUnit 5 odpowiada za uruchomienie testów (test runner) i integrację z narzędziami takimi jak Gradle?",
        options: [
            "JUnit Jupiter",
            "JUnit Vintage",
            "JUnit Platform",
            "JUnit Core"
        ],
        correct: 2
    },
    {
        question: "Do czego służy moduł JUnit Vintage?",
        options: [
            "Dostarcza nowe API do pisania testów w JUnit 5",
            "Umożliwia uruchamianie starszych testów napisanych w JUnit 3 oraz JUnit 4",
            "Generuje raporty pokrycia kodu testami",
            "Służy do tworzenia testów wydajnościowych i obciążeniowych"
        ],
        correct: 1
    },
    {
        question: "Który poziom testów sprawdza współdziałanie między poszczególnymi modułami lub komponentami aplikacji?",
        options: [
            "Testy jednostkowe (Unit Tests)",
            "Testy integracyjne (Integration Tests)",
            "Testy akceptacyjne (Acceptance Tests)",
            "Testy użyteczności (Usability Tests)"
        ],
        correct: 1
    },
    {
        question: "Czym charakteryzują się testy białoskrzynkowe (White-box)?",
        options: [
            "Tester nie zna kodu i testuje wyłącznie na podstawie wymagań biznesowych",
            "Tester zna strukturę kodu i testuje jego wewnętrzną logikę oraz ścieżki wykonania",
            "Wykonywane są wyłącznie przez użytkowników końcowych w środowisku produkcyjnym",
            "Sprawdzają jedynie wydajność i stabilność aplikacji pod dużym obciążeniem"
        ],
        correct: 1
    },
    {
        question: "Na czym polega technika „Mutation testing” wymieniona na wykładzie?",
        options: [
            "Na losowym klikaniu w interfejs użytkownika bez przygotowanego scenariusza",
            "Na porównywaniu dwóch wersji tej samej funkcji wśród prawdziwych użytkowników",
            "Na sprawdzaniu jakości samych testów poprzez celowe wprowadzanie błędów (mutacji) w kodzie",
            "Na szybkim sprawdzeniu podstawowej funkcjonalności tuż po wdrożeniu (Smoke testing)"
        ],
        correct: 2
    },
    {
        question: "Jakich rodzajów testów biblioteka JUnit NIE obsługuje bezpośrednio bez dodatkowych narzędzi (takich jak JMH czy Selenium)?",
        options: [
            "Testów jednostkowych i regresyjnych",
            "Testów parametryzowanych i automatycznych",
            "Testów niefunkcjonalnych oraz akceptacyjnych",
            "Testów integracyjnych"
        ],
        correct: 2
    },
    {
        question: "Co oznacza wzorzec „Given-When-Then” stosowany jako dobra praktyka przy konstrukcji testu?",
        options: [
            "1. Kompilacja kodu, 2. Uruchomienie testu, 3. Usunięcie raportu",
            "1. Dane początkowe (stan), 2. Wykonanie testowanej akcji, 3. Weryfikacja efektu",
            "1. Wybór przeglądarki, 2. Logowanie użytkownika, 3. Wylogowanie",
            "1. Utworzenie mocka, 2. Zgłoszenie wyjątku, 3. Ignorowanie błędu"
        ],
        correct: 1
    },
    {
        question: "Jaka jest główna różnica między asercjami (assert...) a założeniami (assume...) w JUnit?",
        options: [
            "Asercje służą tylko do testów wydajnościowych, a założenia do jednostkowych",
            "Niespełniona asercja oznacza porażkę (błąd) testu, natomiast niespełnione założenie powoduje pominięcie testu",
            "Założenia mogą być używane wyłącznie w metodach statycznych @BeforeAll",
            "Asercje działają tylko w JUnit 4, a założenia zastąpiły je w JUnit 5"
        ],
        correct: 1
    },
    {
        question: "Jakie wymagania muszą spełniać metody oznaczone adnotacjami @BeforeAll oraz @AfterAll (w domyślnej konfiguracji)?",
        options: [
            "Muszą być prywatne i przyjmować co najmniej jeden argument",
            "Muszą być statyczne (static)",
            "Muszą zwracać wartość logiczną boolean",
            "Muszą być umieszczone wewnątrz klasy oznaczonej @Nested"
        ],
        correct: 1
    },
    {
        question: "Kiedy uruchamiana jest metoda oznaczona adnotacją @BeforeEach?",
        options: [
            "Tylko raz przed wszystkimi testami w danej klasie",
            "Przed każdym pojedynczym testem w klasie",
            "Po zakończeniu każdego testu w celu posprzątania zasobów",
            "Wyłącznie wtedy, gdy poprzedni test zakończył się niepowodzeniem"
        ],
        correct: 1
    },
    {
        question: "Która adnotacja pozwala tymczasowo wyłączyć pojedynczy test lub całą klasę testową (opcjonalnie z podaniem powodu)?",
        options: [
            "@Ignored",
            "@SkipTest",
            "@Disabled",
            "@Excluded"
        ],
        correct: 2
    },
    {
        question: "Której adnotacji użyjesz, aby dostarczyć do testu parametryzowanego wiele zestawów argumentów zapisanych bezpośrednio w kodzie w formacie rozdzielanym przecinkami?",
        options: [
            "@ValueSource",
            "@EnumSource",
            "@CsvSource",
            "@MethodSource"
        ],
        correct: 2
    },
    {
        question: "Co sprawdza asercja assertSame(expected, actual) w JUnit?",
        options: [
            "Czy dwa obiekty są sobie równe pod względem wartości (metoda equals)",
            "Czy obie referencje wskazują na dokładnie ten sam obiekt w pamięci",
            "Czy dwie tablice mają identyczną długość i zawartość",
            "Czy żaden z przekazanych obiektów nie ma wartości null"
        ],
        correct: 1
    },
    {
        question: "Do czego służy asercja assertAll(Executable... executables)?",
        options: [
            "Sprawdza, czy wszystkie elementy w kolekcji są różne od null",
            "Grupuje wiele asercji w jednym teście tak, aby wszystkie zostały wykonane niezależnie od ewentualnych niepowodzeń wcześniejszych z nich",
            "Uruchamia wszystkie klasy testowe w pakiecie równolegle",
            "Weryfikuje, czy metoda rzuciła wszystkie wymienione wyjątki jednocześnie"
        ],
        correct: 1
    },
    {
        question: "Czym różni się assertTimeoutPreemptively od zwykłego assertTimeout?",
        options: [
            "assertTimeoutPreemptively mierzy czas w sekundach, a assertTimeout w nanosekundach",
            "assertTimeoutPreemptively natychmiast przerywa wykonywanie testu po przekroczeniu limitu czasu, podczas gdy assertTimeout czeka na zakończenie wywołania",
            "assertTimeoutPreemptively ignoruje przekroczenie czasu na systemie Windows",
            "Nie ma między nimi żadnej różnicy – jedna jest aliasem drugiej"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych ograniczeń dotyczy klasy testowej w JUnit 5?",
        options: [
            "Klasa testowa musi posiadać adnotację @Test nad deklaracją klasy",
            "Klasa testowa nie może być prywatna (private), abstrakcyjna, interfejsem ani typem enum (ale może być typu record)",
            "Klasa testowa musi mieć zawsze modyfikator public",
            "Klasa testowa musi posiadać co najmniej dwa różne konstruktory"
        ],
        correct: 1
    },
    {
        question: "Jakie wymagania musi spełniać standardowa metoda testowa oznaczona adnotacją @Test?",
        options: [
            "Musi być statyczna i zwracać kod błędu typu int",
            "Musi być metodą instancyjną, nie może przyjmować parametrów i zwykle zwraca void",
            "Musi być oznaczona jako public oraz final",
            "Musi deklarować klauzulę throws Exception"
        ],
        correct: 1
    },
    {
        question: "W którym katalogu projektu Gradle domyślnie umieszcza się kod testów jednostkowych JUnit?",
        options: [
            "src/main/test",
            "src/test/java",
            "test/java/src",
            "build/tests/src"
        ],
        correct: 1
    },
    {
        question: "Jakim poleceniem uruchamia się testy w narzędziu Gradle i gdzie generowany jest raport HTML z ich wykonania?",
        options: [
            "Poleceniem gradle run, raport w src/test/report.html",
            "Poleceniem gradle test, raport w build/reports/tests/test/index.html",
            "Poleceniem gradle check-junit, raport w out/junit/summary.html",
            "Poleceniem gradle verify, raport w gradle/reports/index.html"
        ],
        correct: 1
    },


    // Wykład 7 - i18n:

    {
        question: "Co oznacza skrót i18n będący tematem wykładu 7?",
        options: [
            "Integrację środowisk programistycznych (IDE integration)",
            "Internacjonalizację oprogramowania (Internationalization)",
            "Indeksowanie baz danych w Javie (Indexation)",
            "Inicjalizację zmiennych środowiskowych JVM"
        ],
        correct: 1
    },
    {
        question: "W którym pakiecie standardowej biblioteki Javy znajduje się klasa Locale?",
        options: [
            "java.text.Locale",
            "java.time.Locale",
            "java.util.Locale",
            "java.lang.Locale"
        ],
        correct: 2
    },
    {
        question: "Co reprezentuje obiekt klasy Locale (lokalizator) w języku Java?",
        options: [
            "Wyłącznie strefę czasową serwera",
            "Język, kraj oraz wariant kulturowy użytkownika",
            "Ścieżkę do katalogu z plikami konfiguracyjnymi",
            "Kodowanie znaków używane przez konsolę systemową"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych wywołań poprawnie tworzy lokalizator dla języka polskiego w Polsce za pomocą tagu językowego?",
        options: [
            "Locale.ofTag(\"pl_PL\")",
            "Locale.forLanguageTag(\"pl-PL\")",
            "Locale.parse(\"PL-pl\")",
            "Locale.fromIso(\"pl\", \"PL\")"
        ],
        correct: 1
    },
    {
        question: "Jakie właściwości maszyny wirtualnej JVM określają jej domyślną lokalizację (Locale.getDefault())?",
        options: [
            "jvm.locale oraz jvm.region",
            "user.language oraz user.country",
            "os.lang oraz os.territory",
            "system.i18n.language oraz system.i18n.country"
        ],
        correct: 1
    },
    {
        question: "W jaki sposób pozyskuje się obiekt formatujący walutę (NumberFormat) dla konkretnego lokalizatora loc?",
        options: [
            "new NumberFormat(loc)",
            "NumberFormat.getCurrencyInstance(loc)",
            "Currency.getNumberFormatter(loc)",
            "Locale.createCurrencyFormat(loc)"
        ],
        correct: 1
    },
    {
        question: "Jaki typ zwraca metoda parse(String source) klasy NumberFormat podczas parsowania tekstu na liczbę?",
        options: [
            "double",
            "BigDecimal",
            "Number (który następnie można rozpakować np. przez doubleValue())",
            "Optional<Double>"
        ],
        correct: 2
    },
    {
        question: "Jaki wyjątek kontrolowany może zostać rzucony podczas parsowania ciągu znaków przez metodę parse() obiektu NumberFormat?",
        options: [
            "NumberFormatException",
            "ParseException",
            "IllegalLocaleException",
            "InputMismatchException"
        ],
        correct: 1
    },
    {
        question: "Która z poniższych metod klasy java.util.Currency zwraca domyślną liczbę miejsc po przecinku używaną dla danej waluty?",
        options: [
            "getDecimalPlaces()",
            "getFractionSize()",
            "getDefaultFractionDigits()",
            "getPrecision()"
        ],
        correct: 2
    },
    {
        question: "Jak można utworzyć instancję klasy Currency na podstawie trzyliterowego kodu waluty ISO (np. \"PLN\")?",
        options: [
            "new Currency(\"PLN\")",
            "Currency.getInstance(\"PLN\")",
            "Currency.forCode(\"PLN\")",
            "Currency.of(\"PLN\")"
        ],
        correct: 1
    },
    {
        question: "Jaki punkt w czasie stanowi punkt odniesienia („Unix epoch”) dla czasu w Javie?",
        options: [
            "1900-01-01T00:00:00Z (UTC)",
            "1970-01-01T00:00:00Z (UTC)",
            "2000-01-01T00:00:00Z (UTC)",
            "1980-01-01T00:00:00Z (UTC)"
        ],
        correct: 1
    },
    {
        question: "W którym pakiecie znajduje się klasa DateTimeFormatter?",
        options: [
            "java.text.DateTimeFormatter",
            "java.util.format.DateTimeFormatter",
            "java.time.format.DateTimeFormatter",
            "java.time.DateTimeFormatter"
        ],
        correct: 2
    },
    {
        question: "Jaki wynik zwróci sformatowanie daty 20 października 2025 (poniedziałek) za pomocą wzorca \"EEEE, d MMMM yyyy\" z lokalizatorem pl-PL?",
        options: [
            "pon., 20 paź 2025",
            "poniedziałek, 20 października 2025",
            "Monday, 20 October 2025",
            "2025-10-20 poniedziałek"
        ],
        correct: 1
    },
    {
        question: "Do czego służy klasa java.text.Collator?",
        options: [
            "Do łączenia wielu plików .properties w jeden zasób",
            "Do porównywania i sortowania tekstu z uwzględnieniem reguł danego języka (np. polskich znaków diakrytycznych)",
            "Do przeliczania kursów walut pomiędzy różnymi lokalizacjami",
            "Do konwersji dat pomiędzy kalendarzem gregoriańskim a juliańskim"
        ],
        correct: 1
    },
    {
        question: "Jaki interfejs implementuje klasa Collator, dzięki czemu jej instancję można przekazać bezpośrednio do metody Collections.sort(lista, collator)?",
        options: [
            "Comparable",
            "Comparator",
            "Sortable",
            "Formattable"
        ],
        correct: 1
    },
    {
        question: "Jaki wynik da standardowe sortowanie Collections.sort() (bez użycia Collator) dla listy [\"ząb\", \"a\", \"żaba\", \"ąka\"]?",
        options: [
            "[a, ąka, ząb, żaba]",
            "[a, ząb, ąka, żaba]",
            "[a, ząb, żaba, ąka]",
            "[ąka, a, żaba, ząb]"
        ],
        correct: 1
    },
    {
        question: "Za co odpowiada klasa java.util.ResourceBundle?",
        options: [
            "Za formatowanie liczb zmiennoprzecinkowych zgodnie z lokalizacją",
            "Za przechowywanie i automatyczne ładowanie odpowiedniej wersji zasobów językowych (tłumaczeń) dla zadanego Locale",
            "Za wykrywanie strefy czasowej systemu operacyjnego",
            "Za wstawianie parametrów w miejsca {0}, {1} wewnątrz ciągu znaków"
        ],
        correct: 1
    },
    {
        question: "Jak powinny nazywać się pliki z tłumaczeniami w katalogu resources, aby ResourceBundle.getBundle(\"Messages\", new Locale(\"pl\", \"PL\")) poprawnie je odnalazł?",
        options: [
            "pl_PL_Messages.properties",
            "Messages_pl_PL.properties",
            "Messages-pl-PL.xml",
            "Resources_Messages_PL.properties"
        ],
        correct: 1
    },
    {
        question: "Która klasa służy do wstawiania zmiennych (np. w miejsca {0}, {1,number,integer}) w szablony komunikatów pobranych z ResourceBundle?",
        options: [
            "StringFormatter",
            "MessageFormat",
            "LocaleFormat",
            "BundleFormatter"
        ],
        correct: 1
    },
    {
        question: "Jaki tekst powstanie po wykonaniu MessageFormat.format(\"Witaj, {0}! Masz {1,number,integer} nowych wiadomości.\", \"Jan\", 5)?",
        options: [
            "Witaj, {0}! Masz {1} nowych wiadomości.",
            "Witaj, Jan! Masz 5 nowych wiadomości.",
            "Witaj, 5! Masz Jan nowych wiadomości.",
            "Wystąpi błąd kompilacji z powodu niepoprawnej składni {1,number,integer}"
        ],
        correct: 1
    },


    // Wykład 8 - thymeleaf:

    {
        question: "Czym jest Thymeleaf w kontekście architektury aplikacji w Javie?",
        options: [
            "Silnikiem szablonów po stronie serwera przeznaczonym do aplikacji webowych i standalone",
            "Bazą danych NoSQL wbudowaną w Spring Framework",
            "Narzędziem do automatyzacji testów jednostkowych i integracyjnych",
            "Kompilatorem kodu JavaScript po stronie klienta"
        ],
        correct: 0
    },
    {
        question: "Na czym polega koncepcja „naturalnych szablonów” (natural templates) w Thymeleaf?",
        options: [
            "Szablony są pisane wyłącznie w języku Java bez użycia znaczników HTML",
            "Pliki szablonów są poprawnym kodem HTML5 i można je otworzyć bezpośrednio w przeglądarce jako statyczne prototypy",
            "Szablony automatycznie generują kod bazodanowy SQL na podstawie widoku",
            "Szablony działają wyłącznie w trybie wiersza poleceń bez użycia przeglądarki"
        ],
        correct: 1
    },
    {
        question: "Jakie jest główne zadanie silnika szablonów we wzorcu MVC?",
        options: [
            "Zarządzanie połączeniami z bazą danych oraz transakcjami",
            "Wygenerowanie pliku wynikowego (widoku HTML) na podstawie szablonu oraz przekazanych danych (modelu)",
            "Obsługa żądań HTTP i mapowanie adresów URL na klasy kontrolerów",
            "Kompilacja plików .java do kodu bajtowego JVM"
        ],
        correct: 1
    },
    {
        question: "Co przechowuje obiekt klasy Context (kontekst) w silniku Thymeleaf?",
        options: [
            "Wyłącznie ścieżkę do pliku CSS",
            "Model danych, lokalizację oraz ustawienia silnika",
            "Historię zapytań SQL wykonanych przez kontroler",
            "Tylko skompilowane pliki klas Javy"
        ],
        correct: 1
    },
    {
        question: "Która metoda obiektu TemplateEngine służy do przetworzenia szablonu z wykorzystaniem kontekstu i wygenerowania wynikowego kodu HTML?",
        options: [
            "engine.render(\"hello.html\", context)",
            "engine.process(\"hello.html\", context)",
            "engine.compile(\"hello.html\", context)",
            "engine.buildView(\"hello.html\", context)"
        ],
        correct: 1
    },
    {
        question: "Jaka deklaracja przestrzeni nazw (namespace) jest standardowo dodawana w znaczniku &lt;html> szablonu Thymeleaf?",
        options: [
            "xmlns:th=\"http://www.thymeleaf.org\"",
            "xmlns:spring=\"http://www.springframework.org/tags\"",
            "xmlns:mvc=\"http://java.sun.com/thymeleaf\"",
            "xmlns:tpl=\"http://thymeleaf.org/schema\""
        ],
        correct: 0
    },
    {
        question: "Czym różni się atrybut th:text od atrybutu th:utext?",
        options: [
            "th:text służy tylko do liczb, a th:utext wyłącznie do dat",
            "th:text wstawia tekst (escapowany), natomiast th:utext wstawia niesanitowany (nieescapowany) kod HTML",
            "th:text działa w formularzach, a th:utext tylko w nagłówkach tabel",
            "th:utext automatycznie tłumaczy tekst na język angielski"
        ],
        correct: 1
    },
    {
        question: "Który atrybut Thymeleaf wyświetla element HTML wyłącznie wtedy, gdy podany warunek NIE jest spełniony?",
        options: [
            "th:not",
            "th:ifnot",
            "th:unless",
            "th:else"
        ],
        correct: 2
    },
    {
        question: "Do czego służy atrybut th:each w szablonie Thymeleaf?",
        options: [
            "Do warunkowego dodawania klas CSS do elementu",
            "Do iterowania po kolekcji lub tablicy obiektów",
            "Do zastępowania całego dokumentu innym plikiem HTML",
            "Do powiązania pola formularza z obiektem modelu"
        ],
        correct: 1
    },
    {
        question: "Który atrybut pozwala warunkowo dodać kolejną klasę CSS do istniejących już klas elementu HTML?",
        options: [
            "th:addclass",
            "th:classappend",
            "th:styleclass",
            "th:css"
        ],
        correct: 1
    },
    {
        question: "Do czego w Thymeleaf Expression Language służy wyrażenie ${...}?",
        options: [
            "Do budowania dynamicznych adresów URL",
            "Do uzyskiwania dostępu do zmiennych modelu oraz wykonywania na nich operacji",
            "Do odwoływania się do komunikatów z plików .properties (i18n)",
            "Do dołączania zewnętrznych fragmentów szablonów"
        ],
        correct: 1
    },
    {
        question: "Jak zapisać w Thymeleaf odwołanie do wartości klucza 'theme' znajdującego się w mapie 'settings' przekazanej do modelu?",
        options: [
            "${settings->theme}",
            "${settings['theme']}",
            "#{settings.theme}",
            "@{settings/theme}"
        ],
        correct: 1
    },
    {
        question: "W jaki sposób Thymeleaf odczytuje prywatne pola obiektu (np. private boolean active) w wyrażeniu ${user.active}?",
        options: [
            "Wymaga, aby wszystkie pola w klasie były publiczne",
            "Niejawnie wywołuje odpowiednie metody dostępowe (gettery, np. get...() oraz isActive())",
            "Odczytuje je wyłącznie po serializacji obiektu do formatu JSON",
            "Nie pozwala na odczyt pól typu boolean"
        ],
        correct: 1
    },
    {
        question: "Co zwróci wyrażenie ${user.nickname} ?: 'Anonim', jeśli pole nickname obiektu user ma wartość null?",
        options: [
            "Wartość pustą (null)",
            "Tekst 'Anonim' (jako wartość domyślną)",
            "Wyjątek NullPointerException podczas renderowania",
            "Tekst 'user.nickname'"
        ],
        correct: 1
    },
    {
        question: "Do czego służy wyrażenie *{...} (selection expression) w Thymeleaf?",
        options: [
            "Do budowania linków z parametrami zapytania",
            "Do odwoływania się do właściwości obiektu kontekstowego ustawionego wcześniej przez th:object (np. w formularzach)",
            "Do wstawiania plików JavaScript i CSS",
            "Do pobierania tekstów z plików tłumaczeń messages.properties"
        ],
        correct: 1
    },
    {
        question: "Które wyrażenie Thymeleaf EL służy do internacjonalizacji (i18n), czyli pobierania tekstów z plików .properties?",
        options: [
            "${...}",
            "*{...}",
            "#{...}",
            "~{...}"
        ],
        correct: 2
    },
    {
        question: "Jaki adres URL wygeneruje wyrażenie th:href=\"@{/user/{id}(id=${user.id})}\", jeśli user.id wynosi 42, a prefiks kontekstu aplikacji to /app?",
        options: [
            "/user/{42}",
            "/app/user/42",
            "/app/user?id=42",
            "/user/id=42"
        ],
        correct: 1
    },
    {
        question: "Który zapis poprawnie wstawia fragment o nazwie footer z pliku fragments/footer.html w miejsce bieżącego znacznika?",
        options: [
            "&lt;footer th:replace=\"~{fragments/footer :: footer}\">&lt;/footer>",
            "&lt;footer th:href=\"@{fragments/footer :: footer}\">&lt;/footer>",
            "&lt;footer th:text=\"#{fragments/footer.footer}\">&lt;/footer>",
            "&lt;footer th:object=\"${fragments/footer}\">&lt;/footer>"
        ],
        correct: 0
    },
    {
        question: "W których katalogach w standardowej strukturze projektu Java (Spring) umieszcza się odpowiednio szablony HTML Thymeleaf oraz zasoby statyczne (CSS, JS)?",
        options: [
            "Szablony w src/main/java/templates, a zasoby w src/main/web",
            "Szablony w src/main/resources/templates, a zasoby statyczne w src/main/resources/static",
            "Szablony w src/test/resources, a zasoby w src/main/public",
            "Oba rodzaje plików umieszcza się bezpośrednio w katalogu src/main/java"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych narzędzi zostało wymienione na wykładzie jako współczesny, lekki silnik szablonów typu „logic-less” (minimum logiki w widoku), będący alternatywą dla Thymeleaf?",
        options: [
            "JSP (JavaServer Pages)",
            "Mustache",
            "JSF (JavaServer Faces)",
            "Apache Tiles"
        ],
        correct: 1
    },


    // Wykład 9 - Hibernate:

    {
        question: "Na czym polega koncepcja mapowania (mapping) obiektów w języku Java?",
        options: [
            "Na powiązaniu obiektu istniejącego tylko w pamięci procesu JVM z inną standardową reprezentacją danych (np. w bazie danych, pliku lub API)",
            "Na bezpośrednim kompilowaniu kodu Javy do zapytań SQL przed uruchomieniem maszyny wirtualnej",
            "Na automatycznym usuwaniu nieużywanych obiektów z pamięci przez Garbage Collector",
            "Na szyfrowaniu połączenia sieciowego pomiędzy aplikacją kliencką a serwerem bazodanowym"
        ],
        correct: 0
    },
    {
        question: "Które z poniższych narzędzi służy do mapowania obiektowo-relacyjnego (ORM) w Javie, zgodnie z zestawieniem przedstawionym na wykładzie?",
        options: [
            "Jackson",
            "SnakeYAML",
            "Hibernate",
            "OpenCSV"
        ],
        correct: 2
    },
    {
        question: "Czym jest Java Persistence API (JPA)?",
        options: [
            "Gotowym frameworkiem łączącym się bezpośrednio z bazą danych bez potrzeby dodawania zewnętrznych bibliotek",
            "Specyfikacją (standardem) w Javie definiującą zestaw adnotacji i interfejsów w pakiecie jakarta.persistence, opisujących sposób przechowywania obiektów w relacyjnej bazie danych",
            "Wbudowaną w standardowe JDK relacyjną bazą danych działającą w pamięci",
            "Narzędziem do konwersji plików XML i JSON na klasy Javy"
        ],
        correct: 1
    },
    {
        question: "Które stwierdzenie poprawnie opisuje relację między JPA a biblioteką Hibernate?",
        options: [
            "JPA jest starsze od Hibernate i stanowiło inspirację do jego stworzenia",
            "Hibernate jest jedną z implementacji specyfikacji JPA (podobnie jak np. EclipseLink czy OpenJPA)",
            "Hibernate całkowicie zastąpił JPA i nie obsługuje standardowych adnotacji z pakietu jakarta.persistence",
            "JPA zawiera kod wykonawczy odpowiedzialny za sterowniki JDBC, a Hibernate jedynie interfejsy"
        ],
        correct: 1
    },
    {
        question: "Jaką rolę pełni adnotacja @Transient w definicji encji JPA?",
        options: [
            "Oznacza pole jako klucz główny tabeli z automatyczną inkrementacją",
            "Wskazuje, że dane pole klasy nie będzie zapisywane w bazie danych",
            "Wymusza utworzenie osobnej tabeli pośredniczącej dla danego pola",
            "Oznacza encję jako niemodyfikowalną (tylko do odczytu)"
        ],
        correct: 1
    },
    {
        question: "Która adnotacja w JPA służy do określenia nazwy kolumny klucza obcego w relacji między encjami?",
        options: [
            "@JoinTable",
            "@JoinColumn(name = \"column_name\")",
            "@DiscriminatorColumn",
            "@UniqueConstraint"
        ],
        correct: 1
    },
    {
        question: "Kiedy wywoływana jest metoda encji oznaczona adnotacją cyklu życia @PostLoad?",
        options: [
            "Bezpośrednio przed zapisaniem nowej encji do bazy danych",
            "Po załadowaniu encji z bazy danych (po wykonaniu operacji SELECT)",
            "Przed usunięciem encji z bazy danych",
            "Po zaktualizowaniu istniejącego rekordu w bazie danych"
        ],
        correct: 1
    },
    {
        question: "Czym różni się klasa oznaczona adnotacją @MappedSuperclass od klasy oznaczonej jako @Embeddable?",
        options: [
            "@MappedSuperclass to klasa bazowa przekazująca swoje pola encjom dziedziczącym (sama nie będąc encją), natomiast pola klasy @Embeddable są wstawiane bezpośrednio do tabeli innej encji poprzez @Embedded",
            "@MappedSuperclass tworzy w bazie osobną tabelę z kluczem obcym, a @Embeddable służy wyłącznie do relacji wiele-do-wielu",
            "@Embeddable wymaga zawsze strategii dziedziczenia SINGLE_TABLE, a @MappedSuperclass strategii JOINED",
            "Obie adnotacje działają identycznie i są swoimi synonimami w pakiecie jakarta.persistence"
        ],
        correct: 0
    },
    {
        question: "Które z poniższych zestawów wartości określa poprawne strategie dziedziczenia w adnotacji @Inheritance(strategy = ...)?",
        options: [
            "SINGLE_TABLE, JOINED, TABLE_PER_CLASS",
            "AUTO, IDENTITY, SEQUENCE",
            "LAZY, EAGER, CASCADE",
            "STRING, ORDINAL, LOB"
        ],
        correct: 0
    },
    {
        question: "Do czego w JPA służy adnotacja @Enumerated(EnumType.STRING)?",
        options: [
            "Do mapowania dużych obiektów binarnych lub tekstowych (BLOB/CLOB)",
            "Do mapowania typu wyliczeniowego (enum) jako wartości tekstowej w kolumnie bazy danych",
            "Do wymuszenia, aby kolumna tekstowa nie przyjmowała wartości NULL",
            "Do definiowania unikalności kombinacji kolumn tekstowych"
        ],
        correct: 1
    },
    {
        question: "Które z poniższych adnotacji są specyficznymi rozszerzeniami biblioteki Hibernate wykraczającymi poza standardowe JPA?",
        options: [
            "@Entity, @Table, @Column, @Id",
            "@CreationTimestamp, @UpdateTimestamp, @DynamicInsert, @Immutable",
            "@OneToOne, @OneToMany, @ManyToOne, @ManyToMany",
            "@PrePersist, @PostPersist, @PreUpdate, @PostRemove"
        ],
        correct: 1
    },
    {
        question: "Jakie jest zastosowanie adnotacji @DynamicUpdate w bibliotece Hibernate?",
        options: [
            "Automatycznie aktualizuje schemat tabel w bazie przy każdym uruchomieniu aplikacji",
            "Powoduje generowanie w zapytaniu SQL tylko tych kolumn, których wartości faktycznie uległy zmianie",
            "Włącza pamięć podręczną drugiego poziomu (cache L2) dla aktualizowanych encji",
            "Wymusza natychmiastowe zatwierdzenie transakcji po każdej zmianie pola obiektu"
        ],
        correct: 1
    },
    {
        question: "Czym charakteryzuje się obiekt SessionFactory w architekturze Hibernate?",
        options: [
            "Jest lekkim obiektem tworzonym osobno dla każdego pojedynczego zapytania SQL",
            "Jest obiektem „kosztownym”, bezpiecznym wielowątkowo (thread-safe), tworzonym jednorazowo przy starcie aplikacji jako singleton zarządzający m.in. metadanymi ORM i cache'em L2",
            "Służy wyłącznie do wczytywania pliku hibernate.properties i nie ma związku z połączeniami bazodanowymi",
            "Przechowuje pamięć podręczną pierwszego poziomu (cache L1) unikalną dla pojedynczej transakcji"
        ],
        correct: 1
    },
    {
        question: "Dlaczego obiekt klasy Session w Hibernate traktuje się jako obiekt chwilowy, który należy zamykać po zakończeniu pracy?",
        options: [
            "Ponieważ blokuje on całą bazę danych dla innych użytkowników aż do wywołania session.close()",
            "Ponieważ reprezentuje pojedynczą jednostkę pracy z bazą danych oraz utrzymuje pamięć podręczną pierwszego poziomu (cache L1)",
            "Ponieważ po zamknięciu sesji automatycznie usuwane są wszystkie tabele utworzone przez Hibernate",
            "Ponieważ obiekt Session może obsłużyć wyłącznie jedno zapytanie SELECT w całym swoim cyklu życia"
        ],
        correct: 1
    },
    {
        question: "Ile transakcji może obsłużyć pojedynczy obiekt Session w Hibernate?",
        options: [
            "Dokładnie jedną transakcję – po jej zatwierdzeniu sesja staje się bezużyteczna",
            "Wiele kolejnych transakcji, pod warunkiem że tylko jedna transakcja jest aktywna w danym momencie",
            "Wiele transakcji jednocześnie w ramach różnych wątków współdzielących tę samą sesję",
            "Żadnej – transakcjami zarządza bezpośrednio obiekt Configuration"
        ],
        correct: 1
    },
    {
        question: "W jaki sposób można zarejestrować klasę encji bezpośrednio w kodzie Javy przy użyciu obiektu org.hibernate.cfg.Configuration?",
        options: [
            "configuration.addAnnotatedClass(MyEntity.class);",
            "configuration.registerTable(\"users\", MyEntity.class);",
            "configuration.buildEntity(MyEntity.class);",
            "configuration.setProperty(\"hibernate.entity\", MyEntity.class);"
        ],
        correct: 0
    },
    {
        question: "Które z poniższych zadań NIE należy do głównej odpowiedzialności klasy Configuration w Hibernate?",
        options: [
            "Wczytanie ustawień konfiguracyjnych połączenia z bazą danych",
            "Rejestracja klas encji (mapowań ORM)",
            "Utworzenie obiektu SessionFactory",
            "Bezpośrednie wykonywanie zapytań HQL oraz zatwierdzanie transakcji (commit)"
        ],
        correct: 3
    },
    {
        question: "Jaki konstruktor jest wymagany przez Hibernate w klasie encji (np. User)?",
        options: [
            "Konstruktor prywatny przyjmujący obiekt Session jako argument",
            "Konstruktor domyślny (bezargumentowy)",
            "Wyłącznie konstruktor przyjmujący wszystkie pola klasy wraz z kluczem głównym id",
            "Hibernate nie wymaga żadnego konstruktora, ponieważ tworzy obiekty wyłącznie przez instrukcje SQL INSERT"
        ],
        correct: 1
    },
    {
        question: "Co się stanie podczas uruchomienia przykładu z wykładu, jeśli w bazie danych nie istnieje jeszcze tabela users odpowiadająca encji User?",
        options: [
            "Aplikacja zawsze zakończy się błędem krytycznym i przerwie działanie przed otwarciem sesji",
            "Hibernate może automatycznie utworzyć brakującą tabelę (np. CREATE TABLE users ...) zgodnie z definicją encji i konfiguracją hbm2ddl",
            "Dane zostaną zapisane w tymczasowym pliku CSV w katalogu src/main/resources",
            "Hibernate pominie operację zapisu bez zgłaszania jakichkolwiek komunikatów"
        ],
        correct: 1
    },
    {
        question: "Która z poniższych cech została wymieniona na wykładzie jako WADA korzystania z Hibernate?",
        options: [
            "Konieczność pisania dużej ilości powtarzalnego kodu JDBC (boilerplate)",
            "Silne uzależnienie kodu logiki biznesowej od jednego konkretnego dostawcy bazy danych",
            "Narzut wydajnościowy przy dużych operacjach masowych oraz ryzyko generowania nieoptymalnych zapytań przy błędnej konfiguracji",
            "Brak wsparcia dla mechanizmów pamięci podręcznej (cache) i relacji między tabelami"
        ],
        correct: 2
    },


    // Wykład 10 - Spring 1/2:

    {
        question: "Czym różni się framework od biblioteki według wykładu?",
        options: [
            "Framework narzuca strukturę aplikacji, kontroluje przepływ programu i sam wywołuje osadzony w nim kod programisty",
            "Framework nigdy nie zawiera gotowych bibliotek i wymaga ręcznego pisania wszystkich niskopoziomowych funkcji",
            "Biblioteka kontroluje główną pętlę programu, natomiast framework służy wyłącznie do wywoływania pojedynczych funkcji narzędziowych",
            "Framework nie wymaga żadnej globalnej konfiguracji i działa wyłącznie w oparciu o ustawienia domyślne"
        ],
        correct: 0
    },
    {
        question: "Które z poniższych mechanizmów zostały wymienione jako kluczowe mechanizmy Springa?",
        options: [
            "Inversion of Control (IoC), Dependency Injection (DI) oraz Aspect-Oriented Programming (AOP)",
            "Garbage Collection (GC), Just-In-Time Compilation (JIT) oraz Java Native Interface (JNI)",
            "Object-Relational Mapping (ORM), Java Naming and Directory Interface (JNDI) oraz Remote Method Invocation (RMI)",
            "Model-View-ViewModel (MVVM), Event Sourcing oraz Command Query Responsibility Segregation (CQRS)"
        ],
        correct: 0
    },
    {
        question: "Jaką rolę pełni Aspect-Oriented Programming (AOP) we frameworku Spring?",
        options: [
            "Automatycznie zarządza cyklem życia obiektów w pamięci maszyny wirtualnej Javy",
            "Pozwala na wydzielanie bloków logiki (np. przekrojowej) z głównego kodu aplikacji",
            "Służy wyłącznie do mapowania klas Javy na tabele relacyjnej bazy danych",
            "Zastępuje dziedziczenie podczas kompilacji kodu bajtowego"
        ],
        correct: 1
    },
    {
        question: "Która relacja między klasami sprzyja luźnemu powiązaniu komponentów oraz ułatwia testowanie i utrzymanie systemu?",
        options: [
            "Dziedziczenie wielopoziomowe",
            "Agregacja / Kompozycja",
            "Dziedziczenie po klasie abstrakcyjnej",
            "Nadbudowywanie klas finalnych"
        ],
        correct: 1
    },
    {
        question: "Czym różni się agregacja od kompozycji w programowaniu obiektowym?",
        options: [
            "W agregacji obiekty mogą istnieć niezależnie, natomiast w kompozycji odrębne istnienie obiektów składowych nie ma sensu",
            "Agregacja tworzy powiązanie silne oparte na dziedziczeniu, a kompozycja powiązanie luźne",
            "Kompozycja pozwala na współdzielenie jednego obiektu składowego przez wiele kontenerów, a agregacja na to nie pozwala",
            "W kompozycji obiekty tworzone są zawsze leniwie, natomiast w agregacji wyłącznie w konstruktorze statycznym"
        ],
        correct: 0
    },
    {
        question: "Na czym polega paradygmat Inversion of Control (IoC)?",
        options: [
            "Na przeniesieniu odpowiedzialności za tworzenie i zarządzanie obiektami z autorskiego kodu aplikacji do zewnętrznego kontenera",
            "Na ręcznym tworzeniu instancji wszystkich klas w metodzie main za pomocą operatora new",
            "Na odwróceniu kolejności wywoływania konstruktorów w hierarchii dziedziczenia",
            "Na wymuszeniu, aby wszystkie metody w klasach serwisowych były metodami statycznymi"
        ],
        correct: 0
    },
    {
        question: "Co jest zadaniem programisty podczas programowania z użyciem kontenera IoC?",
        options: [
            "Przygotowanie klas, przekazanie ich kontenerowi, stworzenie konfiguracji kontenera oraz jego uruchomienie",
            "Ręczne łączenie obiektów w kodzie i samodzielne zarządzanie kolejnością ich niszczenia w pamięci",
            "Implementacja własnego mechanizmu refleksji do skanowania pakietów aplikacji",
            "Pisanie kodu niskopoziomowego zarządzającego pulą wątków dla każdego obiektu osobno"
        ],
        correct: 0
    },
    {
        question: "Czym jest wzorzec Dependency Injection (DI)?",
        options: [
            "Wzorcem, w którym obiekt nie tworzy samodzielnie swoich zależności, lecz otrzymuje je od zewnętrznego kontenera",
            "Mechanizmem dziedziczenia metod z wielu klas bazowych jednocześnie",
            "Sposobem na bezpośrednie wstrzykiwanie zapytań SQL do kontrolerów REST",
            "Techniką serializacji obiektów Javy do plików konfiguracyjnych XML"
        ],
        correct: 0
    },
    {
        question: "Która metoda wstrzykiwania zależności jest zalecana dla zależności obowiązkowych i niezmiennych w cyklu życia obiektu?",
        options: [
            "Wstrzykiwanie przez konstruktor (Constructor Injection)",
            "Wstrzykiwanie przez setter (Setter Injection)",
            "Wstrzykiwanie przez pole (Field Injection)",
            "Wstrzykiwanie przez metodę statyczną (Static Injection)"
        ],
        correct: 0
    },
    {
        question: "Który sposób wstrzykiwania zależności określono na wykładzie jako niezalecany?",
        options: [
            "Wstrzykiwanie przez konstruktor (Constructor Injection)",
            "Wstrzykiwanie przez setter (Setter Injection)",
            "Wstrzykiwanie przez pole (Field Injection)",
            "Wstrzykiwanie poprzez argument metody konfiguracyjnej @Bean"
        ],
        correct: 2
    },
    {
        question: "Czym jest Bean we frameworku Spring?",
        options: [
            "Obiektem Java zarządzanym przez kontener Spring IoC",
            "Plikiem konfiguracyjnym z rozszerzeniem .properties przechowującym hasła do bazy danych",
            "Każdą klasą w projekcie, która posiada prywatny konstruktor bezargumentowy",
            "Specjalnym interfejsem służącym wyłącznie do obsługi zapytań HTTP"
        ],
        correct: 0
    },
    {
        question: "Jaki jest domyślny zakres (scope) beana w kontenerze Spring?",
        options: [
            "Singleton (tylko 1 egzemplarz w kontenerze)",
            "Prototype (za każdym użyciem nowy egzemplarz)",
            "Request (jeden egzemplarz na każde żądanie HTTP)",
            "Session (jeden egzemplarz na sesję użytkownika)"
        ],
        correct: 0
    },
    {
        question: "Czym różni się Kontekst (ApplicationContext) od Fabryki (BeanFactory) w Spring Framework?",
        options: [
            "Kontekst jest zaawansowanym kontenerem IoC, który oprócz tworzenia beanów i DI obsługuje m.in. komunikaty (i18n), profile środowiskowe oraz integrację ze Spring Boot",
            "Fabryka jest nowszym i bardziej rozbudowanym kontenerem niż ApplicationContext",
            "Kontekst nie potrafi wstrzykiwać zależności, a jedynie wczytuje pliki XML",
            "Fabryka jest wymagana w każdej aplikacji Spring Boot, ponieważ ApplicationContext został z niej całkowicie usunięty"
        ],
        correct: 0
    },
    {
        question: "Która implementacja ApplicationContext jest używana dla aplikacji standalone konfigurowanych za pomocą adnotacji?",
        options: [
            "AnnotationConfigApplicationContext",
            "XmlWebApplicationContext",
            "StaticApplicationContext",
            "FileSystemXmlApplicationContext"
        ],
        correct: 0
    },
    {
        question: "Jaka jest prawidłowa kolejność etapów cyklu życia beana zarządzanego przez kontekst Springa?",
        options: [
            "Utworzenie → Skompletowanie → Inicjalizacja (po skompletowaniu) → Udostępnienie do użycia → Zniszczenie",
            "Inicjalizacja → Utworzenie → Udostępnienie do użycia → Skompletowanie → Zniszczenie",
            "Skompletowanie → Utworzenie → Zniszczenie → Inicjalizacja → Udostępnienie do użycia",
            "Udostępnienie do użycia → Inicjalizacja → Utworzenie → Skompletowanie → Zniszczenie"
        ],
        correct: 0
    },
    {
        question: "Co zapewnia adnotacja @SpringBootApplication umieszczona na klasie startowej w głównym pakiecie projektu?",
        options: [
            "Automatyczne skanowanie podpakietów w poszukiwaniu beanów, dzięki czemu osobna klasa konfiguracyjna jest opcjonalna",
            "Automatyczne generowanie dokumentacji REST API oraz schematu bazy danych SQL",
            "Konwersję wszystkich klas w projekcie na zakres (scope) prototype",
            "Wyłączenie mechanizmu wstrzykiwania zależności na rzecz ręcznego tworzenia obiektów"
        ],
        correct: 0
    },
    {
        question: "Która adnotacja służy do oznaczenia komponentu warstwy dostępu do danych?",
        options: [
            "@Repository",
            "@Service",
            "@RestController",
            "@Configuration"
        ],
        correct: 0
    },
    {
        question: "Jakie zadanie pełni adnotacja @Qualifier podczas wstrzykiwania zależności?",
        options: [
            "Wskazuje konkretnie, który bean wybrać, gdy w kontenerze istnieje wiele kandydatów tego samego typu",
            "Wstrzykuje wartość tekstową lub liczbową bezpośrednio z pliku application.properties",
            "Wymusza utworzenie beana dopiero w momencie jego pierwszego użycia",
            "Oznacza metodę, która ma zostać wywołana tuż przed zniszczeniem beana"
        ],
        correct: 0
    },
    {
        question: "Kiedy wywoływana jest metoda oznaczona adnotacją @PostConstruct?",
        options: [
            "Po utworzeniu beana i wstrzyknięciu jego zależności",
            "Bezpośrednio przed wywołaniem konstruktora klasy",
            "Tuż przed usunięciem beana z kontenera przy zamykaniu aplikacji",
            "Przy każdym wywołaniu dowolnej metody publicznej tego beana"
        ],
        correct: 0
    },
    {
        question: "Do czego służą adnotacje @Lazy oraz @Primary w konfiguracji beanów?",
        options: [
            "@Lazy sprawia, że bean jest tworzony dopiero przy pierwszym użyciu, a @Primary określa domyślny bean, gdy istnieje wiele implementacji danego typu",
            "@Lazy opóźnia zniszczenie beana po zamknięciu aplikacji, a @Primary wymusza kolejność inicjalizacji przed innymi beanami",
            "@Lazy ogranicza działanie beana do profilu produkcyjnego, a @Primary nadaje mu zakres singleton",
            "@Lazy służy do wstrzykiwania wartości z plików properties, a @Primary wskazuje pakiet do skanowania"
        ],
        correct: 0
    },


    // Wykład 11 - Spring 2/2:

    {
        question: "Jaka jest główna różnica między Spring Framework, Spring Boot a Spring Projects?",
        options: [
            "Spring Framework służy do tworzenia aplikacji z komponentów, Spring Boot automatyzuje konfigurację Spring Framework, a Spring Projects to gotowe, dedykowane moduły i rozwiązania",
            "Spring Boot to starsza wersja Spring Framework, natomiast Spring Projects to narzędzie do zarządzania zależnościami w pliku pom.xml",
            "Spring Framework zawiera wbudowany serwer HTTP, a Spring Boot wymaga ręcznego pisania plików konfiguracyjnych XML",
            "Spring Projects to wyłącznie biblioteki frontendowe, podczas gdy Spring Boot odpowiada za warstwę dostępu do relacyjnych baz danych"
        ],
        correct: 0
    },
    {
        question: "Czym różni się tworzenie aplikacji w Spring (bez Boot) od Spring (Boot) Project?",
        options: [
            "W Spring (Boot) Project start odbywa się przez Spring Initializr, konfiguracja jest automatyczna (skanowanie pakietów), a serwer HTTP może być wbudowany",
            "W Spring (Boot) Project nie można używać adnotacji Java, a konfiguracja musi być zapisana wyłącznie w plikach XML",
            "Tradycyjny Spring posiada wbudowany serwer Tomcat, podczas gdy Spring Boot wymaga zewnętrznego serwera aplikacji",
            "Spring (Boot) Project służy wyłącznie do tworzenia aplikacji konsolowych bez obsługi sieciowej"
        ],
        correct: 0
    },
    {
        question: "Jakie trzy adnotacje łączy w sobie adnotacja @SpringBootApplication?",
        options: [
            "@Configuration, @EnableAutoConfiguration oraz @ComponentScan",
            "@Component, @Service oraz @Repository",
            "@Controller, @RestController oraz @ResponseBody",
            "@Bean, @Autowired oraz @Qualifier"
        ],
        correct: 0
    },
    {
        question: "Co robi wywołanie metody SpringApplication.run(App.class, args) w klasie startowej?",
        options: [
            "Tworzy kontekst na podstawie klasy konfiguracyjnej, inicjalizuje beany i zależności, opakowuje args w ApplicationArguments oraz uruchamia wbudowany serwer HTTP (jeśli jest w projekcie)",
            "Kompiluje kod źródłowy Javy do pliku JAR i automatycznie wdraża go na zdalny serwer produkcyjny",
            "Wyłącza skanowanie pakietów i wymusza ręczne rejestrowanie każdego komponentu w metodzie main",
            "Usuwa domyślny profil 'default' i wymusza podanie zmiennych środowiskowych przed uruchomieniem maszyny wirtualnej"
        ],
        correct: 0
    },
    {
        question: "Jaka jest rola adnotacji @Component w Spring Framework?",
        options: [
            "Jest podstawową adnotacją oznaczającą klasę jako komponent Springa, który jest automatycznie wykrywany podczas skanowania pakietów i rejestrowany jako Bean",
            "Służy wyłącznie do oznaczania metod wewnątrz klas konfiguracyjnych, które zwracają obiekty zewnętrznych bibliotek",
            "Wymusza na kontenerze Springa utworzenie nowej instancji klasy przy każdym wywołaniu jej metody",
            "Oznacza klasę jako kontroler REST, który automatycznie serializuje zwracane obiekty do formatu JSON"
        ],
        correct: 0
    },
    {
        question: "Jaką dodatkową funkcjonalność (poza oznaczaniem warstwy dostępu do danych) zapewnia adnotacja @Repository?",
        options: [
            "Automatyczną obsługę i konwersję wyjątków związanych z bazą danych (np. SQLException na DataAccessException)",
            "Automatyczne generowanie tabel w bazie danych na podstawie nazw metod w klasie",
            "Wbudowane szyfrowanie wszystkich zapytań SQL przesyłanych przez sterownik JDBC",
            "Automatyczne udostępnianie metod repozytorium jako publicznych endpointów HTTP GET i POST"
        ],
        correct: 0
    },
    {
        question: "W której warstwie aplikacji stosuje się adnotację @Service?",
        options: [
            "W warstwie logiki biznesowej (operacje domenowe, przetwarzanie danych, walidacja, integracja między warstwami)",
            "W warstwie prezentacji webowej do bezpośredniego mapowania żądań HTTP",
            "W warstwie konfiguracyjnej do zastępowania plików XML",
            "W warstwie niskopoziomowej komunikacji ze sterownikiem bazy danych JDBC"
        ],
        correct: 0
    },
    {
        question: "Czym różni się adnotacja @RestController od klasycznej adnotacji @Controller?",
        options: [
            "@RestController łączy @Controller oraz @ResponseBody, dzięki czemu zwracana wartość metody trafia bezpośrednio jako ciało odpowiedzi HTTP, a nie jako nazwa widoku",
            "@RestController służy wyłącznie do renderowania szablonów HTML po stronie serwera, natomiast @Controller zwraca wyłącznie format XML",
            "@RestController nie jest specjalizacją @Component i wymaga ręcznej rejestracji w pliku konfiguracyjnym",
            "@RestController blokuje możliwość wstrzykiwania komponentów oznaczonych adnotacją @Service"
        ],
        correct: 0
    },
    {
        question: "Do czego służy adnotacja @ControllerAdvice (oraz @RestControllerAdvice)?",
        options: [
            "Do centralizacji logiki wspólnej dla wielu kontrolerów, np. globalnej obsługi wyjątków za pomocą @ExceptionHandler",
            "Do definiowania ścieżek URL dla pojedynczych metod obsługujących żądania GET i POST",
            "Do automatycznego generowania dokumentacji Swagger/OpenAPI dla kontrolerów MVC",
            "Do ograniczania dostępu do kontrolerów wyłącznie dla użytkowników z rolą administratora"
        ],
        correct: 0
    },
    {
        question: "Jak działa adnotacja @RepositoryRestResource w Spring Data REST?",
        options: [
            "Eksponuje repozytorium bezpośrednio jako zasób REST, automatycznie generując endpointy CRUD (GET, POST, PUT, DELETE) zwracające dane w formacie HATEOAS JSON",
            "Zastępuje połączenie z relacyjną bazą danych komunikacją z zewnętrznym serwisem REST",
            "Wymaga napisania pełnej klasy kontrolera dla każdej operacji CRUD zdefiniowanej w interfejsie repozytorium",
            "Służy do zabezpieczania endpointów repozytorium za pomocą protokołu OAuth2"
        ],
        correct: 0
    },
    {
        question: "Co oznacza skrót HATEOAS wspomniany przy omawianiu @RepositoryRestResource?",
        options: [
            "Hypermedia As The Engine Of Application State – w odpowiedzi z serwera przesyłane są linki do powiązanych zasobów, dzięki czemu klient nie musi znać całej struktury API z góry",
            "Hypertext Application Transfer Protocol Over Secure Sockets – protokół szyfrowania komunikacji między kontrolerem a bazą danych",
            "Hierarchical Annotation Tree For Enterprise Object Systems – mechanizm dziedziczenia adnotacji w kontenerze Spring IoC",
            "High Availability Transaction Engine For Object Storage – silnik zarządzania transakcjami w rozproszonych bazach NoSQL"
        ],
        correct: 0
    },
    {
        question: "Jaki charakter mają różnice między adnotacjami @Component, @Service, @Repository i @Controller w kontekście rejestrowania ich w ApplicationContext?",
        options: [
            "Mają charakter semantyczny (określają rolę komponentu w architekturze aplikacji), ponieważ wszystkie pochodzą od @Component i stają się beanami Springa",
            "Każda z tych adnotacji tworzy zupełnie inny typ kontenera IoC w pamięci maszyny wirtualnej Javy",
            "Tylko @Component i @Service są wykrywane podczas skanowania pakietów, pozostałe wymagają ręcznej definicji w XML",
            "Adnotacje te różnią się domyślnym zakresem (scope) – np. @Service jest singletonem, a @Controller zawsze ma zakres prototype"
        ],
        correct: 0
    },
    {
        question: "Jaka jest rola adnotacji @Configuration oraz @Bean w tradycyjnym podejściu Spring (bez Boot)?",
        options: [
            "@Configuration oznacza klasę konfiguracyjną zastępującą plik XML, a zawarte w niej metody z adnotacją @Bean definiują komponenty tworzące aplikację",
            "@Configuration służy do skanowania zewnętrznych bibliotek, a @Bean oznacza klasy modeli bazodanowych",
            "@Configuration wyłącza kontener IoC, natomiast @Bean pozwala na tworzenie obiektów bez użycia konstruktorów",
            "@Configuration jest wymagana w Spring Boot do uruchomienia wbudowanego serwera HTTP"
        ],
        correct: 0
    },
    {
        question: "Dlaczego w Spring Boot tworzenie osobnej klasy konfiguracyjnej z adnotacją @Configuration nie jest wymagane do podstawowego działania aplikacji?",
        options: [
            "Ponieważ istnieje mechanizm auto-konfiguracji, a adnotacja @SpringBootApplication na klasie startowej sama pełni rolę konfiguracji i uruchamia skanowanie podpakietów",
            "Ponieważ Spring Boot przechowuje całą konfigurację beanów w skompilowanym pliku binarnym serwera Tomcat",
            "Ponieważ w Spring Boot wszystkie klasy w projekcie stają się automatycznie beanami bez konieczności używania jakichkolwiek adnotacji",
            "Ponieważ Spring Boot całkowicie zrezygnował z koncepcji kontekstu aplikacji (ApplicationContext)"
        ],
        correct: 0
    },
    {
        question: "Który z wymienionych projektów Spring (Spring Projects) odpowiada za programowanie reaktywne w aplikacjach webowych?",
        options: [
            "Spring WebFlux",
            "Spring Batch",
            "Spring Data",
            "Spring MVC"
        ],
        correct: 0
    },
    {
        question: "Który projekt z ekosystemu Spring Projects służy do przetwarzania wsadowego danych?",
        options: [
            "Spring Batch",
            "Spring Cloud",
            "Spring Security",
            "Spring AI"
        ],
        correct: 0
    },


    // Wykład 12 - Spring MVC:

    {
        question: "Czym różni się aplikacja webowa typu Single-Page Application (SPA) od Multi-Page Application (MPA) w kontekście użycia Spring MVC?",
        options: [
            "W SPA strona HTML generowana jest po stronie klienta, a Spring MVC pełni rolę backendu wysyłającego dane (np. JSON), natomiast w MPA dokument HTML generowany jest po stronie serwera (Spring MVC jako full-stack)",
            "W SPA Spring MVC używa wyłącznie silnika widoków Thymeleaf, podczas gdy w MPA serwer wysyła tylko surowe pliki JSON",
            "Aplikacje SPA nie wykorzystują protokołu HTTP, a MPA działają wyłącznie bez udziału kontenera serwletów",
            "W MPA cała logika renderowania widoku przeniesiona jest do przeglądarki klienta, a w SPA za generowanie HTML odpowiada serwer Tomcat"
        ],
        correct: 0
    },
    {
        question: "Jaki jest główny cel wzorca projektowego Front Controller oraz jaką rolę pełnią w nim Dispatcher i Helper?",
        options: [
            "Centralizacja obsługi wszystkich przychodzących żądań w jednej klasie; Dispatcher przekierowuje żądania do helperów (kontrolerów), które obsługują konkretne żądania",
            "Rozproszenie żądań na wiele niezależnych serwerów bazodanowych; Helper zarządza pulą połączeń JDBC, a Dispatcher kompiluje szablony HTML",
            "Zastąpienie protokołu HTTP połączeniami bezpośrednimi; Dispatcher szyfruje pakiety sieciowe, a Helper zarządza pamięcią JVM",
            "Automatyczne generowanie klas encji na podstawie zapytań SQL; Dispatcher tworzy tabele, a Helper waliduje formularze"
        ],
        correct: 0
    },
    {
        question: "Jakie są główne zadania kontenera serwletów (np. Apache Tomcat, Jetty) w architekturze aplikacji webowej Java?",
        options: [
            "Rejestracja dyspozytora i serwletów oraz obsługa cyklu życia elementów wewnętrznych w środowisku JVM",
            "Tłumaczenie kodu JavaScript na kod bajtowy Javy oraz zarządzanie stylami CSS po stronie przeglądarki",
            "Tworzenie relacyjnych baz danych oraz automatyczne wykonywanie kopii zapasowych plików statycznych",
            "Zarządzanie repozytorium Git i kompilacja projektu za pomocą narzędzia Maven przed każdym żądaniem HTTP"
        ],
        correct: 0
    },
    {
        question: "Czym różnią się konteksty Root oraz Servlet wewnątrz WebApplicationContext?",
        options: [
            "Root zawiera ogólne, gotowe beany z bibliotek, natomiast Servlet zawiera beany opracowane przez developera (często nadpisujące te z Root)",
            "Root służy wyłącznie do przechowywania plików statycznych (CSS/JS), a Servlet przechowuje wyłącznie konfigurację bazy danych",
            "Kontekst Root jest tworzony osobno dla każdego żądania HTTP, podczas gdy Servlet istnieje tylko podczas uruchamiania maszyny JVM",
            "Root odpowiada za renderowanie widoków Thymeleaf, a Servlet za obsługę niskopoziomowych gniazd sieciowych TCP"
        ],
        correct: 0
    },
    {
        question: "Jaka jest prawidłowa kolejność kroków w typowym cyklu pracy backendu w Spring Web MVC?",
        options: [
            "Żądanie zewnętrzne → wybór kontrolera → pobranie i przetworzenie danych → umieszczenie wyników w modelu → wskazanie szablonu → uruchomienie silnika widoków → odpowiedź (np. HTML)",
            "Uruchomienie silnika widoków → wybór kontrolera → żądanie zewnętrzne → pobranie danych → kompilacja klasy głównej → odpowiedź",
            "Żądanie zewnętrzne → uruchomienie silnika widoków → pobranie danych z szablonu → wybór kontrolera → zapis do bazy danych",
            "Wybór kontrolera → kompilacja plików CSS → żądanie zewnętrzne → walidacja odpowiedzi → usunięcie kontekstu serwletu"
        ],
        correct: 0
    },
    {
        question: "W którym katalogu standardowej struktury projektu Spring MVC umieszcza się szablony widoków (np. Thymeleaf), a w którym zasoby takie jak CSS czy JS?",
        options: [
            "Szablony w src/main/resources/templates/, a zasoby statyczne (CSS, JS, obrazy) w src/main/resources/static/",
            "Szablony w src/main/java/templates/, a zasoby statyczne w src/main/resources/messages/",
            "Szablony w src/main/resources/static/, a zasoby statyczne w src/main/webapp/WEB-INF/classes/",
            "Zarówno szablony, jak i pliki CSS/JS umieszcza się bezpośrednio w pakiecie controller obok klas Javy"
        ],
        correct: 0
    },
    {
        question: "Na jakiej podstawie mechanizm Handler Mapping w Spring MVC decyduje, która metoda kontrolera obsłuży żądanie HTTP?",
        options: [
            "Na podstawie adresu URL, metody HTTP, parametrów, nagłówków oraz typu danych wejściowych/wyjściowych (consumes/produces)",
            "Wyłącznie na podstawie nazwy klasy kontrolera oraz liczby argumentów przyjmowanych przez jej konstruktor",
            "Na podstawie czasu odpowiedzi bazy danych oraz kolejności alfabetycznej metod w pliku źródłowym",
            "Wyłącznie na podstawie adresu IP klienta oraz numeru portu, na którym uruchomiony jest kontener serwletów"
        ],
        correct: 0
    },
    {
        question: "Co oznaczają atrybuty consumes i produces w adnotacji mapującej żądanie (np. @PostMapping)?",
        options: [
            "consumes określa akceptowany typ danych żądania (nagłówek Content-Type), a produces określa format danych zwracanych w odpowiedzi",
            "consumes definiuje maksymalną liczbę wątków obsługujących metodę, a produces określa limit pamięci RAM dla odpowiedzi",
            "consumes wskazuje nazwę szablonu wejściowego Thymeleaf, a produces nazwę tabeli w bazie danych",
            "consumes wymusza autoryzację użytkownika, a produces zapisuje wynik metody do pliku logów serwera"
        ],
        correct: 0
    },
    {
        question: "Jaka jest główna różnica między adnotacją @Controller a @RestController?",
        options: [
            "@Controller zwraca nazwy widoków (korzysta z silnika widoków do wygenerowania HTML), natomiast @RestController (= @Controller + @ResponseBody) zwraca bezpośrednio dane (np. JSON) bez użycia silnika widoków",
            "@Controller służy wyłącznie do obsługi żądań POST, podczas gdy @RestController obsługuje wyłącznie żądania GET",
            "@RestController wymaga ręcznej konfiguracji w pliku XML, a @Controller jest wykrywany automatycznie przez Spring Boot",
            "@Controller nie pozwala na korzystanie z obiektu Model, natomiast @RestController zawsze zwraca wyrenderowany dokument HTML"
        ],
        correct: 0
    },
    {
        question: "Które zestawienie adnotacji służących do odbierania danych z żądania (binding) jest poprawne?",
        options: [
            "@RequestParam pobiera parametry query z URL, @PathVariable pobiera zmienne ze ścieżki, a @RequestBody mapuje ciało żądania (np. JSON) na obiekt Javy",
            "@RequestParam pobiera ciało żądania JSON, @PathVariable odczytuje ciasteczka przeglądarki, a @RequestBody pobiera nagłówki HTTP",
            "@PathVariable służy do wiązania pól formularza HTML, @CookieValue pobiera parametry query, a @RequestHeader mapuje ścieżkę URL",
            "@ModelAttribute służy wyłącznie do odczytu nagłówka User-Agent, a @RequestBody pobiera zmienne ze ścieżki URL"
        ],
        correct: 0
    },
    {
        question: "Do czego służy adnotacja @ModelAttribute w metodzie kontrolera?",
        options: [
            "Do automatycznego wiązania wielu parametrów (np. z formularza HTML lub query params) do pól obiektu modelu",
            "Do deserializacji surowego ciała żądania w formacie XML przy użyciu biblioteki Jackson",
            "Do oznaczania metody, która ma zostać uruchomiona w przypadku wystąpienia wyjątku w kontrolerze",
            "Do definiowania nagłówków odpowiedzi HTTP zwracanych przez endpoint REST API"
        ],
        correct: 0
    },
    {
        question: "Jaka jest różnica między adnotacjami walidacyjnymi @NotNull, @NotEmpty oraz @NotBlank?",
        options: [
            "@NotNull sprawdza czy wartość nie jest null, @NotEmpty czy kolekcja lub String nie są puste, a @NotBlank czy String nie jest pusty ani nie zawiera samych spacji",
            "@NotNull dotyczy wyłącznie liczb całkowitych, @NotEmpty wyłącznie dat, a @NotBlank wyłącznie adresów e-mail",
            "@NotBlank sprawdza tylko czy obiekt nie jest nullem, podczas gdy @NotNull usuwa białe znaki z początku i końca napisu",
            "Wszystkie trzy adnotacje działają identycznie i służą wyłącznie do walidacji długości kolekcji"
        ],
        correct: 0
    },
    {
        question: "Jak w metodzie kontrolera uruchamia się walidację obiektu i sprawdza, czy wystąpiły błędy?",
        options: [
            "Oznacza się parametr obiektu adnotacją @Valid i odbiera obiekt BindingResult, na którym wywołuje się metodę hasErrors()",
            "Wywołuje się metodę validate() bezpośrednio na obiekcie Model przed zwróceniem nazwy widoku",
            "Dodaje się adnotację @ExceptionHandler nad polem formularza i sprawdza wartość nagłówka Content-Type",
            "Walidacja uruchamia się automatycznie tylko wtedy, gdy klasa modelu dziedziczy po klasie BindingResult"
        ],
        correct: 0
    },
    {
        question: "Czym różni się obsługa wyjątków za pomocą @ExceptionHandler wewnątrz kontrolera od użycia klasy z adnotacją @ControllerAdvice?",
        options: [
            "@ExceptionHandler w kontrolerze obsługuje wyjątki lokalnie tylko dla tego kontrolera, natomiast @ControllerAdvice pozwala na centralne zarządzanie wyjątkami dla wszystkich kontrolerów w aplikacji",
            "@ExceptionHandler działa wyłącznie dla aplikacji REST API, a @ControllerAdvice wyłącznie dla formularzy HTML",
            "@ControllerAdvice służy do rzucania wyjątków w warstwie bazy danych, a @ExceptionHandler do ich logowania w konsoli",
            "@ExceptionHandler wymaga zwrócenia obiektu ResponseEntity, podczas gdy @ControllerAdvice nie pozwala na przekazywanie komunikatów błędów do modelu"
        ],
        correct: 0
    },
    {
        question: "Jakie jest główne zastosowanie adnotacji @RestControllerAdvice?",
        options: [
            "Globalna obsługa wyjątków w aplikacjach REST API, pozwalająca zwracać dane o błędzie w formacie JSON wraz z precyzyjnie ustawionym kodem statusu HTTP (np. 404, 400, 500)",
            "Automatyczne generowanie dokumentacji endpointów REST oraz walidacja poprawności składniowej plików JSON",
            "Przekierowywanie wszystkich błędów HTTP na statyczną stronę HTML o nazwie error.html",
            "Wstrzykiwanie zależności serwisowych do klas wyjątków rzucanych w warstwie repozytorium"
        ],
        correct: 0
    },


    // Wykład 13 - Spring Security:

    {
        question: "Jaka jest podstawowa różnica między uwierzytelnianiem (authentication) a autoryzacją (authorization) w Spring Security?",
        options: [
            "Uwierzytelnianie to proces potwierdzania tożsamości użytkownika (zakończony utworzeniem obiektu Authentication), natomiast autoryzacja sprawdza, czy uwierzytelniony użytkownik ma dostęp do określonego zasobu",
            "Uwierzytelnianie sprawdza uprawnienia do konkretnych adresów URL, natomiast autoryzacja odpowiada wyłącznie za szyfrowanie haseł w bazie danych",
            "Uwierzytelnianie jest realizowane tylko po stronie przeglądarki za pomocą ciasteczek, natomiast autoryzacja odbywa się wyłącznie w bazie danych SQL",
            "Uwierzytelnianie dotyczy wyłącznie aplikacji REST API z tokenami JWT, natomiast autoryzacja jest używana tylko w logowaniu formularzowym"
        ],
        correct: 0
    },
    {
        question: "Jakie role w architekturze Spring Security pełnią klasy DelegatingFilterProxy oraz FilterChainProxy?",
        options: [
            "DelegatingFilterProxy łączy kontener serwletów z kontekstem aplikacji Springa, natomiast FilterChainProxy pozwala na wstawienie i wybór odpowiedniego łańcucha filtrów (SecurityFilterChain) zdefiniowanego jako beany",
            "DelegatingFilterProxy szyfruje hasła algorytmem BCrypt, natomiast FilterChainProxy odpowiada za mapowanie encji JPA na tabele w bazie danych",
            "DelegatingFilterProxy zastępuje całkowicie DispatcherServlet, natomiast FilterChainProxy generuje kod HTML widoków Thymeleaf",
            "Obie klasy służą wyłącznie do obsługi wyjątków rzucanych w warstwie repozytorium i zamiany ich na kody błędu HTTP 500"
        ],
        correct: 0
    },
    {
        question: "W jaki sposób konfiguruje się obecnie łańcuch filtrów bezpieczeństwa w Spring Security (zastępując przestarzałe WebSecurityConfigurerAdapter)?",
        options: [
            "Tworząc klasę z adnotacjami @Configuration i @EnableWebSecurity oraz definiując bean zwracający obiekt SecurityFilterChain zbudowany za pomocą HttpSecurity",
            "Dziedzicząc po klasie AbstractSecurityDispatcher i nadpisując metodę configureDatabase() w pliku application.properties",
            "Rejestrując każdy filtr ręcznie w pliku web.xml oraz wywołując metodę SecurityContextHolder.init() w metodzie main()",
            "Oznaczając klasę główną aplikacji adnotacją @EnableGlobalFilters bez możliwości użycia wyrażeń lambda"
        ],
        correct: 0
    },
    {
        question: "Do czego służy filtr ExceptionTranslationFilter w łańcuchu filtrów Spring Security?",
        options: [
            "Przechwytuje wyjątki AccessDeniedException oraz AuthenticationException i przekształca je na odpowiednie odpowiedzi HTTP (rozpoczynając uwierzytelnianie lub zgłaszając brak dostępu)",
            "Tłumaczy komunikaty błędów walidacji formularzy na różne języki na podstawie nagłówka Accept-Language",
            "Przechwytuje błędy składniowe zapytań SQL z Hibernate i zapisuje je do pliku logów bezpieczeństwa",
            "Zastępuje wszystkie wyjątki NullPointerException w kontrolerach przekierowaniem na stronę główną aplikacji"
        ],
        correct: 0
    },
    {
        question: "Jakie informacje przechowuje obiekt Authentication umieszczany w SecurityContext po poprawnym zalogowaniu?",
        options: [
            "principal (np. obiekt UserDetails), credentials (np. hasło, zazwyczaj czyszczone po autentykacji), authorities (role/uprawnienia), details (np. IP) oraz status isAuthenticated()",
            "Wyłącznie adres IP klienta, nazwę przeglądarki internetowej oraz czas wygaśnięcia sesji HTTP w milisekundach",
            "Pełną historię zapytań SQL wykonanych przez użytkownika oraz listę wszystkich aktywnych beanów w kontenerze Springa",
            "Klucz prywatny serwera TLS, certyfikat SSL oraz surowy kod źródłowy formularza logowania HTML"
        ],
        correct: 0
    },
    {
        question: "W jaki sposób w metodzie kontrolera Spring MVC można najwygodniej wstrzyknąć obiekt reprezentujący aktualnie zalogowanego użytkownika?",
        options: [
            "Używając adnotacji @AuthenticationPrincipal przy parametrze metody (np. @AuthenticationPrincipal UserDetails user)",
            "Odbierając parametr typu FilterChain bezpośrednio w sygnaturze metody z adnotacją @GetMapping",
            "Wstrzykując obiekt BCryptPasswordEncoder za pomocą adnotacji @RequestBody",
            "Wywołując metodę HttpServletRequest.createSecurityContext() wewnątrz bloku try-catch"
        ],
        correct: 0
    },
    {
        question: "Czym charakteryzuje się domyślna strategia ThreadLocalSecurityContextHolderStrategy i jakie ma ograniczenia?",
        options: [
            "Przechowuje osobny SecurityContext dla każdego wątku (requestu HTTP) w ThreadLocal, przez co nie nadaje się do zadań asynchronicznych (@Async, CompletableFuture) wykonywanych w innych wątkach",
            "Udostępnia jedną globalną instancję SecurityContext dla wszystkich użytkowników aplikacji jednocześnie, co jest zalecane w środowisku produkcyjnym",
            "Automatycznie kopiuje kontekst bezpieczeństwa do wszystkich wątków z puli wątków (thread pool) bez dodatkowej konfiguracji",
            "Zapisuje obiekt Authentication w pamięci podręcznej przeglądarki klienta zamiast po stronie serwera"
        ],
        correct: 0
    },
    {
        question: "Dlaczego strategia InheritableThreadLocalSecurityContextHolderStrategy nie działa poprawnie w przypadku korzystania z puli wątków (thread pool)?",
        options: [
            "Ponieważ wątki z puli wątków istnieją już wcześniej i nie są tworzone jako wątki potomne (dzieci) bieżącego wątku obsługującego żądanie",
            "Ponieważ strategia ta całkowicie blokuje możliwość tworzenia jakichkolwiek nowych wątków w maszynie wirtualnej Javy",
            "Ponieważ kasuje ona obiekt Authentication natychmiast po wyjściu z filtra UsernamePasswordAuthenticationFilter",
            "Ponieważ działa ona wyłącznie w aplikacjach reaktywnych opartych na stosie WebFlux"
        ],
        correct: 0
    },
    {
        question: "Jaka jest rola interfejsów AuthenticationManager, ProviderManager oraz AuthenticationProvider w procesie uwierzytelniania?",
        options: [
            "AuthenticationManager zarządza procesem uwierzytelniania, jego implementacja ProviderManager posiada listę obiektów AuthenticationProvider i deleguje do nich właściwą weryfikację danych (np. z bazy lub LDAP)",
            "AuthenticationProvider zarządza pulą połączeń HTTP, ProviderManager renderuje widoki Thymeleaf, a AuthenticationManager szyfruje pliki statyczne CSS",
            "AuthenticationManager służy wyłącznie do wylogowywania użytkownika, a AuthenticationProvider tworzy tabele użytkowników w bazie danych",
            "ProviderManager zastępuje bazę danych w pamięci RAM, a AuthenticationProvider odpowiada za generowanie tokenów CSRF"
        ],
        correct: 0
    },
    {
        question: "Do czego służy interfejs UserDetailsService i jaką metodę należy w nim zaimplementować?",
        options: [
            "Służy do ładowania danych o użytkowniku (np. z bazy danych) na podstawie loginu poprzez implementację metody loadUserByUsername(String username)",
            "Służy do rejestrowania nowych ścieżek URL w łańcuchu filtrów za pomocą metody registerFilterChain(HttpSecurity http)",
            "Służy do szyfrowania haseł przed zapisem do bazy danych za pomocą metody encodePassword(String rawPassword)",
            "Służy do walidacji poprawności tokenów JWT poprzez implementację metody verifyBearerToken(String token)"
        ],
        correct: 0
    },
    {
        question: "Które z poniższych stwierdzeń opisuje dobrą praktykę dotyczącą encji użytkownika (User) w projekcie ze Spring Security?",
        options: [
            "Hasło w bazie musi być zawsze haszowane (np. za pomocą BCryptPasswordEncoder), a encja powinna uwzględniać flagi stanu konta (np. enabled, accountNonLocked) wymagane przez UserDetails",
            "Hasła należy przechowywać w bazie w postaci jawnego tekstu (plaintext) z prefiksem {noop}, aby przyspieszyć proces logowania",
            "Role użytkownika powinny być zapisywane jako pojedynczy ciąg znaków rozdzielony przecinkami w kolumnie z hasłem",
            "Nazwa użytkownika (username) nie powinna mieć ograniczenia unikalności, aby wielu użytkowników mogło współdzielić ten sam login"
        ],
        correct: 0
    },
    {
        question: "Jaką politykę sesji (SessionCreationPolicy) stosuje się w bezstanowych aplikacjach REST API (np. wykorzystujących tokeny JWT)?",
        options: [
            "SessionCreationPolicy.STATELESS",
            "SessionCreationPolicy.ALWAYS",
            "SessionCreationPolicy.IF_REQUIRED",
            "SessionCreationPolicy.INHERITABLE"
        ],
        correct: 0
    },
    {
        question: "Która adnotacja pozwala na zabezpieczenie konkretnej metody w kontrolerze lub serwisie przed jej wywołaniem na podstawie roli użytkownika (np. hasRole('ADMIN'))?",
        options: [
            "@PreAuthorize",
            "@EnableWebSecurity",
            "@AuthenticationPrincipal",
            "@ExceptionHandler"
        ],
        correct: 0
    },
    {
        question: "Co oznacza zapis .requestMatchers(\"/admin/**\").hasRole(\"ADMIN\") w konfiguracji HttpSecurity?",
        options: [
            "Dostęp do wszystkich ścieżek zaczynających się od /admin/ mają wyłącznie uwierzytelnieni użytkownicy posiadający rolę ADMIN",
            "Wszystkie ścieżki zaczynające się od /admin/ są publicznie dostępne dla niezalogowanych użytkowników",
            "Każdy użytkownik wchodzący na ścieżkę /admin/ otrzymuje automatycznie uprawnienia administratora",
            "Żądania pod adres /admin/ są blokowane dla wszystkich użytkowników, włącznie z administratorem"
        ],
        correct: 0
    },
    {
        question: "Którą zależność należy dodać w pliku build.gradle.kts, aby zintegrować szablony Thymeleaf ze Spring Security (w wersji 6)?",
        options: [
            "org.thymeleaf.extras:thymeleaf-extras-springsecurity6",
            "org.springframework.security:spring-security-thymeleaf-adapter",
            "org.springframework.boot:spring-boot-starter-webflux-security",
            "org.hibernate.validator:thymeleaf-security-bridge"
        ],
        correct: 0
    },


    // Wykład 14 - Spring Data JPA:

    {
        question: "Jaki jest główny cel zestawu podprojektów Spring Data w ekosystemie Spring?",
        options: [
            "Uproszczenie dostępu do danych oraz ujednolicenie pracy z różnymi źródłami danych (relacyjnymi, NoSQL, plikami, API) poprzez spójny model programistyczny",
            "Zastąpienie całkowicie bazy danych w pamięci operacyjnej bez konieczności pisania klas domenowych",
            "Automatyczne generowanie interfejsu użytkownika (HTML/CSS) na podstawie tabel w bazie danych",
            "Zarządzanie wyłącznie połączeniami sieciowymi WebSocket i szyfrowaniem ruchu HTTP"
        ],
        correct: 0
    },
    {
        question: "Które z poniższych stwierdzeń prawidłowo opisuje różnicę między Spring Data JPA a Spring Data JDBC?",
        options: [
            "Spring Data JPA implementuje ORM (np. Hibernate) i operuje na encjach, natomiast Spring Data JDBC nie używa ORM i operuje bezpośrednio na tabelach oraz SQL",
            "Spring Data JDBC posiada wbudowany cache 1 i 2 poziomu, podczas gdy Spring Data JPA wymaga ręcznego pisania zapytań SQL dla każdej operacji CRUD",
            "Spring Data JPA służy wyłącznie do baz nierelacyjnych (NoSQL), natomiast Spring Data JDBC jest przeznaczony tylko do plików CSV i JSON",
            "W każdym projekcie produkcyjnym zaleca się jednoczesne mieszanie JPA i JDBC do obsługi tych samych tabel"
        ],
        correct: 0
    },
    {
        question: "Kiedy w projekcie lepiej zdecydować się na Spring Data JDBC zamiast Spring Data JPA?",
        options: [
            "Gdy wydajność jest głównym priorytetem, wymagana jest pełna kontrola nad złożonymi zapytaniami SQL lub baza danych jest bardzo prosta albo nietypowa",
            "Gdy aplikacja oparta jest na bogatym modelu obiektowym ze złożonymi relacjami @OneToMany i potrzebuje mechanizmu lazy loading",
            "Gdy programista chce uniknąć pisania kodu SQL i polegać na automatycznym zarządzaniu stanem encji oraz cache'owaniu",
            "Gdy aplikacja korzysta z bazy dokumentowej MongoDB zamiast relacyjnej bazy danych"
        ],
        correct: 0
    },
    {
        question: "Czym różni się wzorzec Repository od wzorca DAO (Data Access Object)?",
        options: [
            "Repository działa na wyższym poziomie abstrakcji (bliżej logiki biznesowej i DDD, reprezentując kolekcję obiektów domenowych), podczas gdy DAO jest bliżej bazy danych i kapsułkuje techniczny dostęp do danych",
            "DAO jest wzorcem używanym wyłącznie w Spring Data JPA, natomiast Repository stosuje się tylko w czystym JDBC",
            "Wzorzec DAO wymaga tworzenia jednego interfejsu na całą aplikację, podczas gdy Repository tworzy się osobno dla każdej kolumny w tabeli",
            "Repository wymaga ręcznej implementacji zapytań SQL z użyciem ResultSet, natomiast DAO generuje swoje metody w pełni automatycznie"
        ],
        correct: 0
    },
    {
        question: "Jak w Spring Data JPA tworzy się repozytorium dla encji User o kluczu głównym typu Long?",
        options: [
            "Definiuje się interfejs (np. UserRepository) rozszerzający JpaRepository<User, Long>, dla którego Spring automatycznie generuje implementację",
            "Tworzy się klasę abstrakcyjną dziedziczącą po JdbcTemplate i ręcznie mapuje każdy wiersz za pomocą RowMapper",
            "Implementuje się interfejs ResultSetHandler i rejestruje go w pliku web.xml",
            "Tworzy się klasę oznaczoną adnotacją @Entity, która bezpośrednio wykonuje zapytania SQL w konstruktorze"
        ],
        correct: 0
    },
    {
        question: "Jaka jest hierarchia dziedziczenia głównych interfejsów repozytoriów w Spring Data (od najbardziej ogólnego do najbardziej wyspecjalizowanego dla JPA)?",
        options: [
            "Repository -> CrudRepository -> PagingAndSortingRepository -> JpaRepository",
            "JpaRepository -> CrudRepository -> PagingAndSortingRepository -> Repository",
            "CrudRepository -> Repository -> JpaSpecificationExecutor -> PagingAndSortingRepository",
            "PagingAndSortingRepository -> Repository -> JpaRepository -> CrudRepository"
        ],
        correct: 0
    },
    {
        question: "Jaką funkcjonalność dodaje interfejs PagingAndSortingRepository względem CrudRepository?",
        options: [
            "Metody findAll(Sort sort) oraz findAll(Pageable pageable) umożliwiające sortowanie i stronicowanie (paginację) wyników",
            "Metody saveAndFlush() oraz deleteAllInBatch() służące do natychmiastowego opróżniania kontekstu trwałości",
            "Obsługę dynamicznych zapytań na podstawie przykładowego obiektu (Query by Example)",
            "Możliwość wykonywania natywnych zapytań SQL bez konieczności definiowania encji"
        ],
        correct: 0
    },
    {
        question: "Co robi metoda saveAndFlush(S entity) dostępna w interfejsie JpaRepository?",
        options: [
            "Zapisuje encję i natychmiast wymusza synchronizację (zapis) zmian do bazy danych (flush)",
            "Zapisuje encję wyłącznie w pamięci podręcznej 1 poziomu bez wysyłania zapytania do bazy aż do zamknięcia aplikacji",
            "Usuwa wszystkie rekordy z tabeli przed zapisaniem nowej encji",
            "Zwraca jedynie referencję (proxy) do encji bez jej pobierania z bazy danych"
        ],
        correct: 0
    },
    {
        question: "Jaki jest poprawny schemat budowania nazw własnych metod zapytujących (Query Methods) w interfejsie JpaRepository?",
        options: [
            "{operacja}By{Pole}{Operator}, np. findByAgeGreaterThan(int age)",
            "{Pole}From{Encja}Where{Operator}, np. ageFromUserWhereGreater(int age)",
            "select{Pole}With{Operator}, np. selectAgeWithGreaterThan(int age)",
            "executeSql{Operacja}{Pole}, np. executeSqlFindAge(int age)"
        ],
        correct: 0
    },
    {
        question: "Co zwróci poprawnie zdefiniowana metoda findTop3ByScoreGreaterThan(int score) w repozytorium Spring Data JPA?",
        options: [
            "Listę maksymalnie 3 pierwszych rekordów, których wartość pola score jest większa niż podany parametr",
            "Liczbę całkowitą (long) określającą, ilu użytkowników ma wynik większy niż 3",
            "Wartość logiczną true, jeśli istnieje dokładnie 3 użytkowników spełniających warunek",
            "Wszystkie rekordy z tabeli posortowane rosnąco według pola score z pominięciem pierwszych 3"
        ],
        correct: 0
    },
    {
        question: "Jak w adnotacji @Query w Spring Data JPA napisać zapytanie w czystym (natywnym) języku SQL zamiast JPQL?",
        options: [
            "Ustawiając atrybut nativeQuery = true w adnotacji @Query, np. @Query(value = \"SELECT * FROM users\", nativeQuery = true)",
            "Dodając przedrostek SQL: na początku ciągu znaków wewnątrz @Query",
            "Używając adnotacji @NativeSqlQuery zamiast standardowej adnotacji @Query",
            "Nie ma takiej możliwości – adnotacja @Query obsługuje wyłącznie język JPQL"
        ],
        correct: 0
    },
    {
        question: "Jakie dwie dodatkowe adnotacje są wymagane przy metodzie w repozytorium wykonującej operację UPDATE lub DELETE za pomocą @Query?",
        options: [
            "@Modifying oraz @Transactional",
            "@Entity oraz @Repository",
            "@Autowired oraz @Service",
            "@Indexed oraz @NoRepositoryBean"
        ],
        correct: 0
    },
    {
        question: "Czym charakteryzuje się mechanizm @NamedQuery w porównaniu do @Query?",
        options: [
            "Definiuje się je przy klasie encji (@Entity), obsługuje wyłącznie język JPQL i jest weryfikowane już podczas startu aplikacji",
            "Definiuje się je wyłącznie w pliku application.properties i obsługuje tylko natywny SQL",
            "Służy do automatycznego tworzenia tabel w bazie danych na podstawie plików CSV",
            "Jest kompilowane dopiero w momencie pierwszego wywołania metody przez użytkownika, co uniemożliwia wcześniejsze wykrycie błędów"
        ],
        correct: 0
    },
    {
        question: "Na czym polega mechanizm Query by Example (QBE) w Spring Data JPA?",
        options: [
            "Na tworzeniu dynamicznych zapytań na podstawie przykładowego obiektu encji (probe), w którym pola o wartości null są ignorowane",
            "Na generowaniu przykładowych danych testowych (mocków) i automatycznym wypełnianiu nimi pustej bazy danych",
            "Na pisaniu zapytań SQL w komentarzach Javadoc nad metodami serwisu",
            "Na automatycznym tłumaczeniu zapytań zapisanych w języku naturalnym na składnię JPQL"
        ],
        correct: 0
    },
    {
        question: "Który starter Spring Boota oraz właściwość w application.properties odpowiadają za dodanie Spring Data JPA i automatyczną aktualizację schematu bazy przez Hibernate?",
        options: [
            "Starter spring-boot-starter-data-jpa oraz właściwość spring.jpa.hibernate.ddl-auto=update",
            "Starter spring-boot-starter-jdbc oraz właściwość spring.datasource.ddl-mode=auto",
            "Starter spring-boot-starter-web oraz właściwość spring.hibernate.create-tables=true",
            "Starter spring-boot-starter-data-rest oraz właściwość spring.jpa.sql-update=enabled"
        ],
        correct: 0
    },


    // Testy:
    {
        question: "Metoda Stream.empty():",
        options: [
            "tworzy pusty strumień",
            "zwraca null",
            "sprawdza czy strumień jest pusty"
        ],
        correct: 0
    },
    {
        question: "Operacja pośrednia na strumieniu:",
        options: [
            "zawsze kończy łańcuch przetwarzania strumienia",
            "nie może zwrócić pustego strumienia",
            "może poprzedzać operację terminalną"
        ],
        correct: 2
    },
    {
        question: "W plikach XML atrybut xmlns:",
        options: [
            "deklaruje używaną w dokumencie przestrzeń nazw",
            "wstawia inny plik XML w miejscu wywołania",
            "mapuje dane XML na obiekty Java"
        ],
        correct: 0
    },
    {
        question: "Server TCP/IP tworzy obiekt klasy java.net.ServerSocket w celu:",
        options: [
            "zamiany go na ServerSocketChannel",
            "nasłuchiwania połączeń",
            "zapisania adresu IP klienta"
        ],
        correct: 1
    },
    {
        question: "Po nawiązaniu połączenia TCP/IP z klientem serwer może obsługiwać jego żądania w trybie nieblokującym używając:",
        options: [
            "java.nio.channels.SocketChannel",
            "java.nio.channels.DatagramChannel",
            "java.net.ServerSocket"
        ],
        correct: 0
    },
    {
        question: "Adnotacja biblioteki Lombok @RequiredArgsConstructor:",
        options: [
            "zawsze utworzy konstruktor",
            "wyklucza użycie @Setter",
            "dotyczy pól klasy oznaczonych private final"
        ],
        correct: 2
    },
    {
        question: "W Thymeleaf Expression Language dostęp do zmiennych modelu zapewnia wyrażenie:",
        options: [
            "~{...}",
            "@{...}",
            "${...}"
        ],
        correct: 2
    },
    {
        question: "Używając biblioteki JUnit Jupiter, test do wykonania definiuje się za pomocą:",
        options: [
            "wyłącznie dedykowanych adnotacji",
            "asercji, czyli metod z grupy assert..",
            "asumpcji, czyli metody z grupy assume..."
        ],
        correct: 1
    },
    {
        question: "Używając biblioteki Hibernate operacje zapisu do bazy danych realizuje się za pomocą obiektu klasy:",
        options: [
            "SessionFactory",
            "Session",
            "Configuration"
        ],
        correct: 1
    },
    {
        question: "W Spring Framework Dependency Injection (DI) służy do zarządzania:",
        options: [
            "kontekstem aplikacji",
            "bibliotekami zewnętrznymi",
            "zależnościami pomiędzy komponentami (beans) aplikacji"
        ],
        correct: 2
    },
    {
        question: "Przekształcanie obiektu Java do formatu zewnętrznego (np. XML, JSON) to:",
        options: [
            "unmarshalling",
            "marshalling",
            "parsowanie"
        ],
        correct: 1
    },
    {
        question: "RetentionPolicy.SOURCE oznacza, że adnotacja:",
        options: [
            "zostanie usunięta przez kompilator",
            "jest dostępna w runtime",
            "jest zapisana w pliku .class"
        ],
        correct: 0
    },
    {
        question: "Prefiks atrybutów w szablonach Thymeleaf to:",
        options: [
            "tf:",
            "this:",
            "th:"
        ],
        correct: 2
    },
    {
        question: "Wywołanie Stream.empty() zwraca:",
        options: [
            "pusty strumień",
            "null",
            "true lub false"
        ],
        correct: 0
    },
    {
        question: "Czy interfejsy mogą być elementami strumienia?",
        options: [
            "tak",
            "nie",
            "zależy to od wersji JDK"
        ],
        correct: 0
    },
    {
        question: "distinct jest operacją strumieniową:",
        options: [
            "pośrednią",
            "terminalną",
            "bezpośrednią"
        ],
        correct: 0
    },
    {
        question: "Gniazdo połączeniowe TCP/IP to:",
        options: [
            "Socket",
            "URLConnection",
            "InetSocketAddress"
        ],
        correct: 0
    },
    {
        question: "Pakiet java.nio obejmuje klasy realizujące:",
        options: [
            "nieblokujące wejście wyjście",
            "nowe interfejsy sieciowe",
            "szyfrowanie transmisji TCP/IP"
        ],
        correct: 0
    },
    {
        question: "W Hibernate wygenerowanie wielu obiektów SessionFactory na podstawie pojedynczej konfiguracji jest:",
        options: [
            "niemożliwe",
            "niezalecane",
            "zawsze konieczne"
        ],
        correct: 1
    },
    {
        question: "Bean w Spring Framework to:",
        options: [
            "każdy obiekt w kontenerze",
            "synonim @Component",
            "prototyp"
        ],
        correct: 0
    },

    // --- GRUPA B ---
    {
        question: "Czy obiekty typu enum mogą być elementami strumienia?",
        options: [
            "tak",
            "nie",
            "zależy to od wersji JDK"
        ],
        correct: 0
    },
    {
        question: "Używając metody Stream.of(...) nie można wygenerować strumienia:",
        options: [
            "pustego",
            "z elementami typu int",
            "jednoelementowego"
        ],
        correct: 1
    },
    {
        question: "Gniazdo nasłuchujące serwera TCP/IP to:",
        options: [
            "InetSocketAddress",
            "DatagramSocket",
            "ServerSocket"
        ],
        correct: 2
    },
    {
        question: "Budowanie obiektu Java z formatu zewnętrznego (np. XML, JSON) to:",
        options: [
            "unmarshalling",
            "marshalling",
            "parsowanie"
        ],
        correct: 0
    },
    {
        question: "W Hibernate sesja:",
        options: [
            "musi zawierać jedną transakcję",
            "może zawierać wiele transakcji",
            "odbywa się wewnątrz transakcji"
        ],
        correct: 1
    },
    {
        question: "Atrybut Thymeleaf th:each oznacza:",
        options: [
            "iterację",
            "instrukcję warunkową",
            "przetwarzanie strumienia"
        ],
        correct: 0
    },
    {
        question: "Klasa Channel z pakietu java.nio.channels definiuje tylko operacje:",
        options: [
            "jednokierunkowe nieblokujące",
            "dwukierunkowe blokujące",
            "wejścia i wyjścia"
        ],
        correct: 2
    },
    {
        question: "Do pól klasy typu private można wstrzykiwać zależności:",
        options: [
            "tylko przez setter (Setter Injection)",
            "tylko przez konstruktor (Constructor Injection)",
            "zarówno przez setter, jak i konstruktor"
        ],
        correct: 2
    },
    {
        question: "RetentionPolicy.CLASS oznacza, że adnotacja:",
        options: [
            "zostanie usunięta przez kompilator",
            "jest dostępna w runtime",
            "jest zapisana w pliku .class"
        ],
        correct: 2
    },
    {
        question: "allMatch jest operacją strumieniową:",
        options: [
            "pośrednią",
            "terminalną",
            "bezpośrednią"
        ],
        correct: 1
    },
    {
        question: "Filtry Spring Security działają w kontekście:",
        options: [
            "aplikacji",
            "servlet-a",
            "kontrolera"
        ],
        correct: 1
    },
    {
        question: "Interfejsem bazowym dla wszystkich repozytoriów Spring Data JPA jest:",
        options: [
            "Repository&lt;T, ID>",
            "CrudRepository&lt;T, ID>",
            "JpaRepository&lt;T>"
        ],
        correct: 0
    },
    {
        question: "Query by Example jest częścią:",
        options: [
            "Spring Data JPA",
            "Hibernate",
            "JDBC"
        ],
        correct: 0
    },
    {
        question: "Proces sprawdzania prawa dostępu do zasobu to:",
        options: [
            "autentykacja",
            "uwierzytelnianie",
            "autoryzacja"
        ],
        correct: 2
    },
    {
        question: "W architekturze MVC mapowanie żądań http nie może odbyć się na podstawie:",
        options: [
            "typu danych wejściowych",
            "parametrów żądania",
            "wersji API JVM"
        ],
        correct: 2
    },
    {
        question: "Do pobierania danych z żądania http nie służy adnotacja:",
        options: [
            "@ModelAttribute",
            "@RequestMapping",
            "@RequestParam"
        ],
        correct: 1
    },
    {
        question: "Adnotacja @RequestMapping:",
        options: [
            "może zastąpić @GetMapping",
            "nie może określić typu mediów",
            "może przekierować żądanie"
        ],
        correct: 0
    },
    {
        question: "Metoda JpaRepository sprawdzająca, czy encja o podanej wartości pola email istnieje to:",
        options: [
            "boolean emailExists(String email)",
            "User existsByEmail(String email)",
            "boolean existsByEmail(String email)"
        ],
        correct: 2
    },
    {
        question: "Adnotacja @NoRepositoryBean zapobiega generowaniu komponentu na podstawie:",
        options: [
            "interfejsu",
            "klasy",
            "rekordu"
        ],
        correct: 0
    },
    {
        question: "Wzorzec Repository:",
        options: [
            "wyklucza użycie SQL",
            "wyklucza użycie wzorca DAO",
            "wyklucza konieczność posługiwania się inną logiką niż domenową"
        ],
        correct: 2
    },

    // --- GRUPA B ---
    {
        question: "Wzorzec projektowy DAO jest używany:",
        options: [
            "wyłącznie z JDBC",
            "wyłącznie z JPA",
            "w celu oddzielenia logiki biznesowej i dostępu do danych"
        ],
        correct: 2
    },
    {
        question: "Metoda JpaRepository zliczająca encje, dla których pole active jest true to:",
        options: [
            "long countByActiveTrue()",
            "long countByActiveIsTrue()",
            "long countByTrueActive()"
        ],
        correct: 0
    },
    {
        question: "Proces potwierdzania tożsamości użytkownika to:",
        options: [
            "logowanie",
            "uwierzytelnianie",
            "autoryzacja"
        ],
        correct: 1
    },
    {
        question: "Konteksty kontrolera architektury MVC i filtrów Spring Security:",
        options: [
            "nigdy się nie pokrywają",
            "zawsze się pokrywają",
            "są wzajemnie wstrzykiwane"
        ],
        correct: 0
    },
    {
        question: "Metoda JpaRepository usuwająca encje, których pole status ma określoną wartość to:",
        options: [
            "long deleteIfStatus(String status)",
            "long deleteByStatus(String status)",
            "long removeIfStatus(String status)"
        ],
        correct: 1
    },
    {
        question: "Adnotację @RestController można zastąpić adnotacjami:",
        options: [
            "@Controller + @ResponseBody",
            "@Controller + @ServiceBody",
            "@Controller + @GetBody"
        ],
        correct: 0
    },
    {
        question: "W klasie oznaczonej adnotacją @Configuration można używać adnotacji:",
        options: [
            "@Bean",
            "@Component",
            "@ComponentScan"
        ],
        correct: 0
    },
    {
        question: "W architekturze MVC front kontroler:",
        options: [
            "wykonuje wszystkie żądania http",
            "przekierowuje żądania http",
            "zawsze korzysta z szablonów widoków"
        ],
        correct: 1
    },
    {
        question: "Metoda CRUD Iterable&lt;T> findAll():",
        options: [
            "może zwrócić tablicę obiektów",
            "gwarantuje zwracany typ",
            "nie może zwrócić null"
        ],
        correct: 1
    },
    {
        question: "W Spring Security FilterChainProxy umożliwia:",
        options: [
            "zbudowanie własnego łańcucha filtrów",
            "buforowanie odpowiedzi filtrów",
            "buforowanie żądań http"
        ],
        correct: 0
    },
    {
        question: "Proces sprawdzania prawa dostępu do zasobu to:",
        options: [
            "autoryzacja",
            "uwierzytelniania",
            "autentykacja"
        ],
        correct: 0
    },
    {
        question: "Filtr Spring Security:",
        options: [
            "może wygenerować odpowiedź http",
            "nie może wygenerować odpowiedzi http",
            "działa tylko po wywołaniu kontrolera"
        ],
        correct: 0
    },
    {
        question: "Do metod CRUD nie należy:",
        options: [
            "create",
            "read",
            "upsert"
        ],
        correct: 2
    },
    {
        question: "Kolejność filtrów w łańcuchu Spring Security:",
        options: [
            "nigdy nie wpływa na jego działanie",
            "zawsze wpływa na jego działanie",
            "może wpływać na jego działanie"
        ],
        correct: 2
    },
    {
        question: "Klasa oznaczona adnotacją @SpringBootApplication:",
        options: [
            "jest komponentem framework-a Spring",
            "jest klasą konfiguracyjną framework-a Spring",
            "jest statyczna"
        ],
        correct: 1
    },
    {
        question: "Adnotacja @ControllerAdvice:",
        options: [
            "jest specjalizacją @RestControllerAdvice",
            "pozwala obsługiwać wyjątki Java w klasie, która jest nią oznaczona",
            "pozwala obsługiwać wyjątki http w klasie, która jest nią oznaczona"
        ],
        correct: 1
    },
    {
        question: "Przekazywanie fragmentu ścieżki jako danych do kontrolera zapewnia adnotacja:",
        options: [
            "@RequestParam",
            "@RequestHeader",
            "@PathVariable"
        ],
        correct: 2
    },
    {
        question: "W Spring Security ExceptionTranslationFilter służy do:",
        options: [
            "przekształcania wyjątków",
            "przekierowywania wyjątków",
            "generowania odpowiedzi http"
        ],
        correct: 0
    },
    {
        question: "W Spring Data JpaRepository to:",
        options: [
            "klasa",
            "interfejs",
            "typ wyliczeniowy"
        ],
        correct: 1
    },
    {
        question: "Metoda repozytorium Optional<T> findById(ID id):",
        options: [
            "może zwrócić null",
            "zawsze zwraca obiekt Java",
            "jest asynchroniczna"
        ],
        correct: 1
    },

    // --- GRUPA B ---
    {
        question: "W łańcuchu Spring Security transformer to:",
        options: [
            "kontroler",
            "servlet",
            "filtr"
        ],
        correct: 2
    },
    {
        question: "Proces potwierdzania tożsamości użytkownika to:",
        options: [
            "logowane",
            "autoryzacja",
            "uwierzytelnianie"
        ],
        correct: 2
    },
    {
        question: "W architekturze MVC Model jest dostępny w kontekście:",
        options: [
            "servlet-a",
            "tylko aplikacji",
            "tylko front kontrolera"
        ],
        correct: 0
    },
    {
        question: "Adnotacja @RequestMapping:",
        options: [
            "może zastąpić @GetMapping",
            "nie może określić typu mediów",
            "może przekierować żądanie"
        ],
        correct: 0
    },
    {
        question: "W Spring Security obiekt DelegatingFilterProxy służy do:",
        options: [
            "definicji pamięci podręcznej filtra",
            "definicji logiki filtra za pomocą serwisu",
            "definicji logiki filtra za pomocą bean-a"
        ],
        correct: 2
    },
    {
        question: "Adnotacji @Component używamy:",
        options: [
            "w klasie konfiguracyjnej",
            "do oznaczenia klasy konfiguracyjnej",
            "do oznaczenia klasy komponentu"
        ],
        correct: 2
    },
    {
        question: "Metoda repozytorium Iterable<T> findAll():",
        options: [
            "może zwrócić tablicę obiektów",
            "gwarantuje zwracany typ",
            "nie może zwrócić null"
        ],
        correct: 1
    },
    {
        question: "Wzorzec Repository opiera się na:",
        options: [
            "encjach modelowych",
            "języku SQL",
            "obiektach DAO"
        ],
        correct: 0
    },
    {
        question: "Spring Data jest:",
        options: [
            "implementacją Java Hibernate",
            "implementacją Java JPA",
            "niezależny od Java Hibernate"
        ],
        correct: 2
    },
    {
        question: "Mapowanie obiektowo relacyjne jest dostępne w:",
        options: [
            "JPA",
            "JDBC",
            "JPA i JDBC"
        ],
        correct: 0
    }

];

const categoryRanges = [
    {name: "Wykład 1 - Adnotacje", start: 0, end: 20},
    {name: "Wykład 2 - Strumienie", start: 20, end: 40},
    {name: "Wykład 3 - XML", start: 40, end: 60},
    {name: "Wykład 4 - TCP/IP", start: 60, end: 80},
    {name: "Wykład 5 - Lombok", start: 80, end: 100},
    {name: "Wykład 6 - JUnit", start: 100, end: 120},
    {name: "Wykład 7 - i18n", start: 120, end: 140},
    {name: "Wykład 8 - Thymeleaf", start: 140, end: 160},
    {name: "Wykład 9 - Hibernate", start: 160, end: 180},
    {name: "Wykład 10 - Spring 1/2", start: 180, end: 200},
    {name: "Wykład 11 - Spring 2/2", start: 200, end: 216},
    {name: "Wykład 12 - Spring MVC", start: 216, end: 231},
    {name: "Wykład 13 - Spring Security", start: 231, end: 246},
    {name: "Wykład 14 - Spring Data JPA", start: 246, end: 266},
    {name: "Testy z poprzednich lat", start: 266, end: allQuestions.length}
];

categoryRanges.forEach(cat => {
    for (let i = cat.start; i < cat.end; i++) {
        if (allQuestions[i]) allQuestions[i].category = cat.name;
    }
});