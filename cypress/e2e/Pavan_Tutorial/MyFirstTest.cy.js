
describe('My First suite', () => {

    it('verify title-postive', function() {
        cy.viewport(1280,720)
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.title().should('eq','OrangeHRM')
    })

    /*
    it('Verify title-negative', function() {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login")
        cy.title().should('eq','OrangeHRM123')
    }) */
})