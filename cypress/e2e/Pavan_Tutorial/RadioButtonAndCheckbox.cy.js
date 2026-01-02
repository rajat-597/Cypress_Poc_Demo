describe("Radio and checkbox interaction", () => {

   /* it("Radio Button handling", () => {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")

        cy.get("input[value = 'radio1']").should('be.visible')
        cy.get("input[value = 'radio2']").should('be.visible')

        // first click the radio1 and verify radio2 is not checked
        cy.get("input[value = 'radio1']").check().should('be.checked')
        cy.get("input[value = 'radio2']").should('not.be.checked')

        // vice - versa
        cy.get("input[value = 'radio2']").check().should('be.checked')
        cy.get("input[value = 'radio1']").should('not.be.checked')
    }) */

    it("CheckBox handling", () => {
        cy.visit("https://testautomationpractice.blogspot.com/")

        // check sunday
       //  cy.get("#sunday").should('be.visible')
       // cy.get("#sunday").check().should('be.checked')

        // uncheck sunday
       // cy.get("#sunday").uncheck().should('not.be.checked')

        // select all the checkbox and uncheck at once
       // cy.get("input.form-check-input[type ='checkbox']").should('be.visible')
       // cy.get("input.form-check-input[type ='checkbox']").check().should('be.checked')
       // cy.get("input.form-check-input[type ='checkbox']").uncheck().should('not.be.checked')

        // select only first and last element
        cy.get("input.form-check-input[type ='checkbox']").first().check().should('be.checked')
        cy.get("input.form-check-input[type ='checkbox']").last().check().should('be.checked')


    })    
})