import { test as base, mergeTests,expect } from '@playwright/test';
import { test as basePageFixture } from './basePage-fixture';
import { test as navigationFixture } from './navigation-fixture';

const test = mergeTests(basePageFixture, navigationFixture);

export { test, expect };