// Generated from: src\features\Profile.feature
import { test } from "../../../src/fixtures/fixture.ts";

test.describe('Profile Management', () => {

  test.beforeEach('Background', async ({ Given, And, bookstoreEP, loginEP }, testInfo) => { if (testInfo.error) return;
    await Given('Login by API with valid credentials', null, { loginEP }); 
    await And('I add a book with title "Learning JavaScript Design Patterns" with ISBN "9781449331818" to my collection', null, { bookstoreEP }); 
  });
  
  test('Delete a book from the collection', async ({ Given, When, Then, And, bookStorePage, loginPage, profilePage }) => { 
    await Given('I navigate to the book store', null, { bookStorePage }); 
    await When('I access to Login page', null, { bookStorePage }); 
    await Then('I login with valid credentials', null, { loginPage }); 
    await And('I stay on the profile page after login successfully', null, { profilePage }); 
    await When('I input "Learning JavaScript Design Patterns" into the Profile search box', null, { profilePage }); 
    await Then('I should see multiple books related to "Learning JavaScript Design Patterns" in the Profile results', null, { profilePage }); 
    await When('I click on the delete icon for "Learning JavaScript Design Patterns"', null, { profilePage }); 
    await And('I click on OK button of confirmation modal', null, { profilePage }); 
    await And('I click on OK button of alert to confirm deletion', null, { profilePage }); 
    await Then('I should not see "Learning JavaScript Design Patterns" in the Profile results', null, { profilePage }); 
  });

});

// == technical section ==

test.use({
  $test: [({}, use) => use(test), { scope: 'test', box: true }],
  $uri: [({}, use) => use('src\\features\\Profile.feature'), { scope: 'test', box: true }],
  $bddFileData: [({}, use) => use(bddFileData), { scope: "test", box: true }],
});

const bddFileData = [ // bdd-data-start
  {"pwTestLine":11,"pickleLine":7,"tags":[],"steps":[{"pwStepLine":7,"gherkinStepLine":4,"keywordType":"Context","textWithKeyword":"Given Login by API with valid credentials","isBg":true,"stepMatchArguments":[]},{"pwStepLine":8,"gherkinStepLine":5,"keywordType":"Context","textWithKeyword":"And I add a book with title \"Learning JavaScript Design Patterns\" with ISBN \"9781449331818\" to my collection","isBg":true,"stepMatchArguments":[{"group":{"start":24,"value":"\"Learning JavaScript Design Patterns\"","children":[{"start":25,"value":"Learning JavaScript Design Patterns","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"},{"group":{"start":72,"value":"\"9781449331818\"","children":[{"start":73,"value":"9781449331818","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":12,"gherkinStepLine":8,"keywordType":"Context","textWithKeyword":"Given I navigate to the book store","stepMatchArguments":[]},{"pwStepLine":13,"gherkinStepLine":9,"keywordType":"Action","textWithKeyword":"When I access to Login page","stepMatchArguments":[]},{"pwStepLine":14,"gherkinStepLine":10,"keywordType":"Outcome","textWithKeyword":"Then I login with valid credentials","stepMatchArguments":[]},{"pwStepLine":15,"gherkinStepLine":11,"keywordType":"Outcome","textWithKeyword":"And I stay on the profile page after login successfully","stepMatchArguments":[]},{"pwStepLine":16,"gherkinStepLine":12,"keywordType":"Action","textWithKeyword":"When I input \"Learning JavaScript Design Patterns\" into the Profile search box","stepMatchArguments":[{"group":{"start":8,"value":"\"Learning JavaScript Design Patterns\"","children":[{"start":9,"value":"Learning JavaScript Design Patterns","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":17,"gherkinStepLine":13,"keywordType":"Outcome","textWithKeyword":"Then I should see multiple books related to \"Learning JavaScript Design Patterns\" in the Profile results","stepMatchArguments":[{"group":{"start":39,"value":"\"Learning JavaScript Design Patterns\"","children":[{"start":40,"value":"Learning JavaScript Design Patterns","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":18,"gherkinStepLine":14,"keywordType":"Action","textWithKeyword":"When I click on the delete icon for \"Learning JavaScript Design Patterns\"","stepMatchArguments":[{"group":{"start":31,"value":"\"Learning JavaScript Design Patterns\"","children":[{"start":32,"value":"Learning JavaScript Design Patterns","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]},{"pwStepLine":19,"gherkinStepLine":15,"keywordType":"Action","textWithKeyword":"And I click on OK button of confirmation modal","stepMatchArguments":[]},{"pwStepLine":20,"gherkinStepLine":16,"keywordType":"Action","textWithKeyword":"And I click on OK button of alert to confirm deletion","stepMatchArguments":[]},{"pwStepLine":21,"gherkinStepLine":17,"keywordType":"Outcome","textWithKeyword":"Then I should not see \"Learning JavaScript Design Patterns\" in the Profile results","stepMatchArguments":[{"group":{"start":17,"value":"\"Learning JavaScript Design Patterns\"","children":[{"start":18,"value":"Learning JavaScript Design Patterns","children":[{"children":[]}]},{"children":[{"children":[]}]}]},"parameterTypeName":"string"}]}]},
]; // bdd-data-end