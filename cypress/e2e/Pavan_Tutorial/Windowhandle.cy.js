describe("Windows", () => {
    it.skip("Approach 1 to handle child tab", () => {
        cy.visit("https://the-internet.herokuapp.com/windows")
        cy.get("#content a").invoke('removeAttr', 'target').click()
        // validate new url 
        cy.url().should('include', 'https://the-internet.herokuapp.com/windows/new')

    })

    it("Approach 2 to handle child tab", () => {
        cy.visit("https://the-internet.herokuapp.com/windows")
        cy.get("#content a").then((e) => {
           let newUrl  = e.prop('href');
           cy.visit(newUrl)
        })
        // validate new url 
        cy.url().should('include', 'https://the-internet.herokuapp.com/windows/new')
        cy.wait(4000)
        cy.go('back')


    })
})