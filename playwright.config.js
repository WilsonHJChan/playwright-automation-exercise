import { defineConfig } from "@playwright/test";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({

    testDir: "./tests",

    workers: 1,

    use: {
        headless: process.env.CI ? true : false
    }

});