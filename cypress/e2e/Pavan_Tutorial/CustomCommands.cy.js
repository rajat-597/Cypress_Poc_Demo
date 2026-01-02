
describe('Create or overwrite custom commands', () => {
    it.skip('Handling links', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.get("#user-name").type("standard_user")
        cy.get("#password").type("secret_sauce")
        cy.get("#login-button").click()

        // Direct way
        //cy.get('#item_4_title_link').click()

        // custom command
        cy.clickLink('Sauce Labs Backpack')

        cy.get('.inventory_details_name.large_size').should('have.text', 'Sauce Labs Backpack')


        //cy.get("a").should('have.length',20)
    })

    it('Handling links - Overwrite existing contains for case sensitive', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.get("#user-name").type("standard_user")
        cy.get("#password").type("secret_sauce")
        cy.get("#login-button").click()

        // Direct way
        //cy.get('#item_4_title_link').click()

        // custom command 
        cy.clickLink('SAUCE LABS BACKPACK') 

        cy.get('.inventory_details_name.large_size').should('have.text', 'Sauce Labs Backpack')

    })
    it.only('Login command', () => {
        cy.visit('https://www.saucedemo.com/')
        cy.loginapp("standard_user", "secret_sauce")
        cy.get('.app_logo').contains('Swag Labs')

    })
})