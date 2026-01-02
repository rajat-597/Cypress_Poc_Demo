describe('Navigation Command', () => {
    it('Navigation', () => {
        cy.visit('https://www.demoblaze.com/')
        cy.title().should('eq', 'STORE')

        cy.get('#tbodyid h4 > a').eq(3).click()
        cy.get('.btn.btn-success.btn-lg').should('have.text','Add to cart')

        //  back Navigation
        cy.go('back')
        cy.title().should('eq', 'STORE')

        // Forward Navigation

        cy.go('forward')
        cy.get('.btn.btn-success.btn-lg').should('have.text','Add to cart')

        // back Navigation using value
        cy.go(-1)
        cy.title().should('eq', 'STORE')

        // Forward Navigation using value

        cy.go(1)
        cy.get('.btn.btn-success.btn-lg').should('have.text','Add to cart') 

        cy.reload()





    })
})