import {chromium, webkit, test} from "@playwright/test"

test('Launch browser',async () => {

let edgeBrowser=await chromium.launch({headless:false,channel:"msedge"})

let edgeContext=await edgeBrowser.newContext()

let Page =await edgeContext.newPage()

await Page.goto('https://www.redbus.in')

await Page.waitForTimeout(3000)

console.log(await Page.title())

console.log(Page.url())

let webkitBrowser=await webkit.launch({headless:false,channel:"webkit"})

let webkitContext=await edgeBrowser.newContext()

let webkitPage =await webkitContext.newPage()

await webkitPage.goto('https://www.flipkart.com')

await webkitPage.waitForTimeout(3000)

console.log(await webkitPage.title())

console.log(webkitPage.url())
  
})