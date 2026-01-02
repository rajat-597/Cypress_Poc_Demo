describe('Navigation command', () => {
    it('Navigation flow', () => {
        cy.visit("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login", {timeout: 10000},)
        cy.contains('Login').should('be.visible')
        cy.reload(true)
        cy.contains('Login').should('be.visible')
          // Now switching to new origin → rahulshettyacademy.com
        cy.origin('https://rahulshettyacademy.com', () => {
            cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
            cy.contains('Practice Page').should('be.visible')
        })
        cy.go('back')
        cy.contains('Login').should('be.visible')


    })
})