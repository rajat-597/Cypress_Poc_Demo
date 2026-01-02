import 'cypress-file-upload';

describe("File upload Scenario", () => {
    it.skip("Single File Upload", () => {
        cy.visit("http://the-internet.herokuapp.com/upload")
        cy.get("#file-upload").attachFile('sample2.txt')
        cy.get("#file-submit").click()
        cy.get("#content > div > h3").contains("File Uploaded!")
    })

    it.skip("Single File Upload - Rename", () => {
        cy.visit("http://the-internet.herokuapp.com/upload")
        cy.get("#file-upload").attachFile({filePath : 'sample2.txt', fileName: 'myFile.txt'})
        cy.get("#file-submit").click()
        cy.get("#content > div > h3").contains("File Uploaded!")
    })

    it.skip("Single File Upload - Drag and drop", () => {
        cy.visit("http://the-internet.herokuapp.com/upload")
        cy.get("#drag-drop-upload").attachFile('sample3.txt', {subjectType: 'drag-n-drop'})
        cy.get("#drag-drop-upload span:first-child").contains("sample3.txt")
    })

    it.skip('Multiple files Upload ',() =>{
        cy.visit('https://testautomationpractice.blogspot.com/');
        cy.get('#multipleFilesInput').attachFile(["sample2.txt", "sample3.txt"]);
        cy.get("#multipleFilesForm button[type = 'submit']").click()
        cy.wait(3000);

        cy.get('#multipleFilesStatus').should('contain.text','Multiple files selected:')
       
      })

      it.only('File upload - Shadow Dom',()=>{
       
        cy.visit("https://www.htmlelements.com/demos/fileupload/shadow-dom/index.htm");
        cy.get('.smart-browse-input', {includeShadowDom:true}).attachFile("sample2.txt");
        cy.wait(5000);

        cy.get('.smart-item-name',{includeShadowDom:true}).contains('sample2.txt');

    })
})