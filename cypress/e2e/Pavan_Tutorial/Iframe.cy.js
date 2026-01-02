import 'cypress-iframe';

describe("Handling Frame", () => {
    it.skip('Appraoch 1 for handling Iframe', () => {
        cy.visit("https://the-internet.herokuapp.com/iframe")
        cy.get("#mce_0_ifr")
        .its('0.contentDocument.body')
        .should('be.visible')
        .then((body) => {
            cy.wrap(body).find("p").should('include.text', 'Your content goes here.')
            // to perform other actions
            //cy.wrap(body).find("#abc").type("some value");

      })

    })

    it.skip('Approach 2 for handling Iframe', () => {
        cy.visit("https://the-internet.herokuapp.com/iframe")
        cy.getIframe('#mce_0_ifr')
        .find('p')
        .should('include.text', 'Your content goes here.')

    })

    it('Approach 3 using cypress-iframe',() => {
        cy.visit("https://the-internet.herokuapp.com/iframe")
        cy.frameLoaded('#mce_0_ifr') // load the frame
        cy.iframe('#mce_0_ifr')  // Switch to iframe context
        .find('p')
        .should('contain.text', 'Your content goes here.')

    })

})