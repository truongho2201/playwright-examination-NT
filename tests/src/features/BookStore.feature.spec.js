// Generated from: src\features\BookStore.feature
import { test } from "../../../src/fixtures/fixture.ts";

test.describe('Book Store Management', () => {

  test('Search the book with multiple results', async ({ Given, When, Then, bookStorePage }) => { 
    await Given('I navigate to the book store', null, { bookStorePage }); 
    await When('I input "design" into the BookStore search box', null, { bookStorePage }); 
    await Then('I should see multiple books related to "design" in the BookStore results', null, { bookStorePage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\BookStore.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":6,"pickleLine":3,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given I navigate to the book store","stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Action","textWithKeyword":"When I input \"design\" into the BookStore search box","stepMatchArguments":[{"group":{"start":8,"value":"\"design\"","children":[{"start":9,"value":"design","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":9,"gherkinStepLine":6,"keywordType":"Outcome","textWithKeyword":"Then I should see multiple books related to \"design\" in the BookStore results","stepMatchArguments":[{"group":{"start":39,"value":"\"design\"","children":[{"start":40,"value":"design","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end