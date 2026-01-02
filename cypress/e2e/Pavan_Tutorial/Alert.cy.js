describe('Alert', () => {

    it.skip('Normal Alert', () => {
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get("button[onclick = 'myFunctionAlert()']").click()

        cy.on('window:alert', (t) => {
            expect(t).to.contain('I am an alert box!')

        })
    })

    it.skip('confirm Alert', () => {
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get("button[onclick = 'myFunctionConfirm()']").click()

        // by default, cy will close ok alert 
        cy.on('window:confirm', (t) => {
            expect(t).to.contain('Press a button!')

        })
        cy.get('#demo').should('have.text', 'You pressed OK!')
    })    

    it.skip('confirm Alert', () => {
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get("button[onclick = 'myFunctionConfirm()']").click()

        // we are clsoing alert with close button
        cy.on('window:confirm', (t) => {
            expect(t).to.contain('Press a button!')

        })
        cy.on('window:confirm', () => false)
        cy.get('#demo').should('have.text', 'You pressed Cancel!')
    }) 

    it.skip('prompt Alert', () => {
        cy.visit("https://testautomationpractice.blogspot.com/")

        // to validate propmt first we need to store the value that we want to pass
        cy.window().then((win) => {
            cy.stub(win, 'prompt').returns('Harry Potter')
        })
        // cy.on('window:prompt', () => false) 
        cy.get("button[onclick = 'myFunctionPrompt()']").click()
        cy.get('#demo').should('have.text', 'Hello Harry Potter! How are you today?')
    })
    

    // 4) Authenticated Alert

    it('Authenticated Alert', () => {
        //cy.visit("https://the-internet.herokuapp.com/basic_auth", {auth: {username : "admin", password : "admin"}})
        cy.visit("https://admin:admin@the-internet.herokuapp.com/basic_auth")
        cy.get("#content > div > p").should('include.text', "Congratulations! You must have the proper credentials.")

    })

})