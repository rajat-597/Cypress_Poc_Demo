describe("Web table Sceanrio", () => {

    it("Count number of rows and column in Table", () => {
        cy.visit("https://www.tutorialspoint.com/selenium/practice/webtables.php")
        cy.get(".table.table-striped.mt-3> tbody>tr").should('have.length', 5)
        cy.get(".table.table-striped.mt-3> thead>tr>th").should('have.length',7)
    })

    it("Get Specific element from the table", () => {
        cy.visit("https://www.tutorialspoint.com/selenium/practice/webtables.php")
        cy.get(".table.table-striped.mt-3> tbody>tr:nth-child(3)>td:nth-child(4)").contains('kierra@example.com')
    })

     it("Read all the rows & Columns data in the first page", () => {
        cy.visit("https://www.tutorialspoint.com/selenium/practice/webtables.php")
        cy.get(".table.table-striped.mt-3> tbody>tr")
        .each(($row, index, $rows) => {
            cy.wrap($row).within( () =>{
                cy.get("td")
                .each(($col, index, $cols) => {
                    cy.log($col.text());
                })
            })
        })
    })
})