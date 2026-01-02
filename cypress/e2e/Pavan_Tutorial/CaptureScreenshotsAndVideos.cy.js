describe('Screenshots and video', () => {
    it('Capture Screenshots and videos', () => {
        cy.visit("https://www.demoblaze.com/index.html")
       // cy.screenshot('homepage')
       // cy.get('#tbodyid h4 > a').eq(3).screenshot('samsung mobile')

       //Automatically capture screenshot & video on failure - only when on  execute through CLI

       cy.get('#tbodyid h4 > a').eq(3).click()
       cy.get('#tbodyid .name').should('have.text', 'Samsung galaxy s6')
    })
})