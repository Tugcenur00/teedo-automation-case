# Teedo Automation Case

Playwright ile yazılmış test otomasyon projesi.

## Proje Yapısı

```
teedo-automation-case/
├── src/
│   ├── main/java/com/teedo/    # Page Object Model sınıfları
│   └── test/java/com/teedo/    # Test sınıfları
├── pom.xml                      # Maven yapılandırması
└── README.md                    # Bu dosya
```

## Gereksinimler

- Java 11 veya üzeri
- Maven 3.6+

## Kurulum

```bash
cd teedo-automation-case
mvn clean install
```

## Test Çalıştırma

Tüm testleri çalıştır:
```bash
mvn test
```

Belirli test sınıfını çalıştır:
```bash
mvn test -Dtest=SampleTest
```

## Teknolojiler

- **Playwright**: Web otomasyon kütüphanesi
- **TestNG**: Test framework
- **Maven**: Build management
- **Log4j**: Logging

## Lisans

MIT
