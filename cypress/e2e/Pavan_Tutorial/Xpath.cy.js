
describe("xpath learning", () => {
    it("xpath locator", () => {
        cy.visit("https://www.demoblaze.com/")
        cy.xpath("//div[@id = 'tbodyid']/div").should('have.length',9)

    })

    it("chained xpath locator", () => {
        cy.visit("https://www.demoblaze.com/")
        cy.xpath("//div[@id = 'tbodyid']").xpath("./div").should('have.length',9)

    })
})