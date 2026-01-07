# Prompts

Prompts to create tests using Jest

## Prompt 1

You are an expert developer in JavaScript, with extensive experience using Jest for unit tests.
It is required to set up a JS environment for unit tests using Jest.
I want you to analyze this project and describe the steps to achieve the goal.

Do you understand?

## Prompt 2

You are an expert in coding unit tests using Jest and TypeScript.
You need to create a unit test suite using Jest for the functionality of inserting candidates into a database.

You have the backend code (directory backend/). So, you have to create tests using Jest for the following:
* 1: To receive the candidate form data.
* 2: To save this data in the database (mock the data so as not to alter the database, use a mock Prisma client https://www.prisma.io/blog/testing-series-1-8eRB5p0Y8o#mock-prisma-client](https://www.prisma.io/blog/testing-series-1-8eRB5p0Y8o#mock-prisma-client)

At least create one of each (minimum two tests in total)

Use this file to write the tests: tests-iniciales.test.ts
There is no user story nor acceptance criteria; use the backend folder to infer fields, rules, validation, errors expected, responses, etc.

Plan everything in steps to complete step by step.

Do you understand? Ask me any questions if you have any doubts.

## Prompt 3

Questions response:
1: Create all these tests
2: Use directly in the test file
3: both type tests
Proceed with the first step. When you finish, let me know to have a look and confirm it. I'll let you know when you continue to the next steps.
You got it?

## Prompt 4

Continue to the step 2

## Prompt 5

Everything works perfect!. Continue to the step 3

## Prompt 6

I run the test; however, i got two errors in suite 2, check what is wrong there.
I don´t think is neccesary to start the database, do I?

## Prompt 7

I think something is missing; everything is fucked up.
