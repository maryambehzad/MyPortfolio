describe("Portfolio App", () => {
  it("visits the home page", () => {
    cy.visit("http://localhost:5173");
    cy.contains("Welcome to My Portfolio").should("be.visible");
  });
});