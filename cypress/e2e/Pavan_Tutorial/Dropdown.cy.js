describe("handling Dropdown", () => {

   /* it("select dropdown", () => {
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get("#country")
        .select('India')
        .should('have.value', 'india') // we can use have.vlaue for select dropdown for bootstrap we can use have.text mostly
    }) */

       it.skip("select Autosuggestion dropdown", () => {
        cy.visit("https://rahulshettyacademy.com/AutomationPractice/")
        cy.get("#autocomplete").click()
        cy.get("#autocomplete").type('ind')
        cy.get('#ui-id-1 .ui-menu-item-wrapper').should('include.text', 'India')
        cy.get("#ui-id-1").contains(/^India$/).click()
        cy.get("#autocomplete").should('have.value', 'India');
    }) 
    
    it("select dynamic Autosuggestion dropdown", () => {
        cy.visit("https://www.google.com/")
        cy.get("textarea[name='q']").click()
        .type('cypress automation')

        cy.wait(3000)
        cy.get(".wM6W7d > span").should('have.length',13)

          // Close Google popup if it appears
        cy.get('body').then($body => {
            if ($body.find("button:contains('I agree')").length) {
                cy.contains("I agree").click();
            }
            if ($body.find("button:contains('Accept all')").length) {
                cy.contains("Accept all").click();
            }
    });

        cy.get(".wM6W7d > span").each(($el,index,$list) => {
            if($el.text() == 'cypress automation tool' ){
                cy.wrap($el).click()
            }
        })
        cy.get("textarea[name='q']").should('have.value','cypress automation tool')
    })


})