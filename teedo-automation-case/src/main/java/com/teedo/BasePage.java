package com.teedo;

import com.microsoft.playwright.*;

public class BasePage {
    protected Page page;
    protected Browser browser;
    protected BrowserContext context;

    public BasePage(Page page) {
        this.page = page;
    }

    public void navigateTo(String url) {
        page.navigate(url);
    }

    public void click(String selector) {
        page.click(selector);
    }

    public void fill(String selector, String text) {
        page.fill(selector, text);
    }

    public String getText(String selector) {
        return page.textContent(selector);
    }

    public void close() {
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
