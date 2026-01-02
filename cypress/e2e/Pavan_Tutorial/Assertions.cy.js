describe("Assertions Demo", () => {

    it("Implicit Assertion", () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
       /* cy.url().should('include','orangehrmlive')
        cy.url().should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        cy.url().should('contain','opensource') */

       /*cy.url().should('include','orangehrmlive')
        .should('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        .should('contain','opensource') */

       /*cy.url().should('include','orangehrmlive')
        .and('eq','https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
        .and('contain','opensource') */

       // cy.title().should('eq', 'OrangeHRM')
       // .and('not.include','abcHrm')

       // we can apply implicits assertion on element as well

       cy.get(".orangehrm-login-branding > img").should('be.visible') // logo visible
       .and('exist') // logo exist

       cy.xpath("//a").should('have.length', 5) // No of links

       cy.xpath("//input[@name = 'username']").type("Admin")
       cy.xpath("//input[@name = 'username']").should('have.value', 'Admin')
    })

    it('Explicit Assertion', {retries:2}, () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.xpath("//input[@name = 'username']").type("Admin")
        cy.xpath("//input[@name = 'password']").type("admin123")
        cy.xpath("//button[normalize-space() = 'Login']").click()

        let expName = 'firstname lastname'

        cy.get(".oxd-userdropdown-name", {timeout:5000}).then( (x) => {
            let actName = x.text()
            
            // BDD style
            expect(actName).to.equal(expName)
            //expect(actName).to.not.equal(expName)
            
            // TDD style
            assert.equal(actName,expName)
            //assert.notEqual(actName, expName)

        })

    })
})