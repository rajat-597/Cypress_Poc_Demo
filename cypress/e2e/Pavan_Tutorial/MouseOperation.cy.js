import 'cypress-iframe';
require('@4tw/cypress-drag-drop'); 

describe("Performing Mouse Related Operation", () => {
    it.skip("MouseHover Action", () => {
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get("div.dropdown-content >a:first-child").should('not.be.visible')
        //cy.get("button.dropbtn").trigger('mouseover')
        cy.get("div.dropdown-content").invoke('show') 
        cy.get("div.dropdown-content >a:first-child").should('be.visible')

    })

    it.skip("Right click Action", () => {
        cy.visit("http://swisnl.github.io/jQuery-contextMenu/demo.html")

        // Approach 1
       // cy.get("span.context-menu-one").trigger('contextmenu')
       // cy.get("body > ul > li.context-menu-item.context-menu-icon.context-menu-icon-paste > span").should('be.visible')

         // Approach 2
        cy.get("span.context-menu-one").rightclick()
        cy.get("body > ul > li.context-menu-item.context-menu-icon.context-menu-icon-paste > span").should('be.visible')
 

    })

    it.skip("Double click Action", () => {
        cy.visit("https://www.w3schools.com/tags/tryit.asp?filename=tryhtml5_ev_ondblclick3")
        cy.frameLoaded('#iframeResult')

        // Approach 1
        cy.iframe('iframe#iframeResult').find("[ondblclick= 'myFunction()']").trigger('dblclick')
        cy.iframe('iframe#iframeResult').find("input#field2").should('have.value', "Hello World!")

        //Appraoch2 - dblclick()
        //cy.iframe('#iframeResult').find("button[ondblclick='myFunction()']").dblclick();
        //cy.iframe('#iframeResult').find('#field2').should('have.value','Hello World!');
 
    })

    it.skip('Drag and Drop using plugin', () => {
        cy.visit("https://testautomationpractice.blogspot.com/")
        cy.get('#draggable').should('be.visible')
        cy.get('#droppable').should('be.visible')

        cy.wait(3000);
        cy.get('#draggable').drag('#droppable',{force:true});
   })

   it("Scroll Action", () => {
        cy.visit('https://testautomationpractice.blogspot.com/')

        cy.get('#HTML7 .widget-content')
        .scrollIntoView({ duration: 2000 })
        .should('be.visible')
   })


})
