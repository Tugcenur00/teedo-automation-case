package com.teedo;

import com.microsoft.playwright.*;
import org.testng.annotations.*;

public class SampleTest {
    private Browser browser;
    private BrowserContext context;
    private Page page;

    @BeforeClass
    public void setup() {
        browser = Playwright.create().chromium().launch(new BrowserType.LaunchOptions().setHeadless(false));
        context = browser.newContext();
        page = context.newPage();
    }

    @Test
    public void testNavigateToGoogle() {
        page.navigate("https://www.google.com");
        String title = page.title();
        System.out.println("Page title: " + title);
    }

    @AfterClass
    public void tearDown() {
        if (page != null) {
            page.close();
        }
        if (context != null) {
            context.close();
        }
        if (browser != null) {
            browser.close();
        }
    }
}
