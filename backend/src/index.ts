
import "dotenv/config";

import express from "express";
import cors from "cors";

import { sanityClient } from "./config/sanity.js";
import { createImageUrlBuilder } from "@sanity/image-url";

import type { SearchResponse } from "./types/search.types.js";

const app = express();

app.use(cors());
app.use(express.json());

// #sanity - Generate image URLs from Sanity
const imageBuilder = createImageUrlBuilder(sanityClient);


// #route - Test endpoint
app.get("/api/hello", (req, res) => {

    res.json({
        message: "hello from the fithub api!"
    });

});


// #route - Get homepage images and text from Sanity
app.get("/api/homepage", async (req, res) => {

    try {

        const homepage = await sanityClient.fetch(`
            *[_type == "homepage"] | order(_updatedAt desc)[0] {
                image,
                secondImage,
                text
            }
        `);

        if (!homepage) {

            res.status(404).json({
                message: "No homepage content found in Sanity."
            });

            return;
        }

        // #image - Generate URL for the original image
        const imageUrl = homepage.image
            ? imageBuilder.image(homepage.image).width(1600).url()
            : null;

        // #image - Generate URL for the secondary image
        const secondImageUrl = homepage.secondImage
            ? imageBuilder.image(homepage.secondImage).width(1600).url()
            : null;

        // #response - Send both images and text to frontend
        res.json({
            image: imageUrl,
            secondImage: secondImageUrl,
            text: homepage.text
        });

    } catch (error) {

        console.error("Error fetching homepage from Sanity:", error);

        res.status(500).json({
            message: "Failed to fetch homepage content."
        });

    }

});


 // #route - Get Schedule page from Sanity
app.get("/api/schedule", async (req, res) => {

    try {

        // #sanity - Fetch Schedule document and referenced trainer
        const schedule = await sanityClient.fetch(`
            *[_type == "schedule"][0] {
                title,
                heroImage,

                trainer -> {
                    name,
                    bio,
                    profileImage,
                    specialties,
                    experienceYears
                }
            }
        `);


        // #validation - Check if Schedule exists
        if (!schedule) {

            res.status(404).json({
                message: "Schedule not found."
            });

            return;
        }


        // #image - Generate hero image URL
        const heroImage = schedule.heroImage
            ? imageBuilder.image(schedule.heroImage).width(1600).url()
            : null;


        // #image - Generate trainer profile image URL
        const trainerImage = schedule.trainer?.profileImage
            ? imageBuilder.image(schedule.trainer.profileImage).width(800).url()
            : null;


        // #response - Send Schedule data to frontend
        res.json({

            title: schedule.title,

            heroImage,

            trainer: schedule.trainer
                ? {
                    name: schedule.trainer.name,
                    bio: schedule.trainer.bio,
                    profileImage: trainerImage,
                    specialties: schedule.trainer.specialties,
                    experienceYears: schedule.trainer.experienceYears,
                }
                : null,

        });

    } catch (error) {

        console.error("Error fetching Schedule from Sanity:", error);

        res.status(500).json({
            message: "Failed to fetch Schedule."
        });

    }

});



// #route - Get popular classes from Sanity
app.get("/api/popular-classes", async (req, res) => {

    try {

        // #sanity - Fetch selected exercises
        const exercises = await sanityClient.fetch(`
            *[
                _type == "exercise" &&
                lower(name) in ["aerobics", "spinning", "weight lifting"]
            ] {
                _id,
                name,
                image
            }
        `);

        // #validation - Check if exercises exist
        if (!exercises || exercises.length === 0) {

            res.status(404).json({
                message: "No popular classes found in Sanity."
            });

            return;
        }

        // #image - Generate image URLs
        const popularClasses = exercises.map((exercise: any) => ({

            id: exercise._id,
            name: exercise.name,

            image: exercise.image
                ? imageBuilder.image(exercise.image).width(1600).url()
                : null

        }));

        // #response - Send popular classes to frontend
        res.json(popularClasses);

    } catch (error) {

        console.error("Error fetching popular classes from Sanity:", error);

        res.status(500).json({
            message: "Failed to fetch popular classes."
        });

    }

});


// #route - Get the booked classes shown on "My Schedule" from Sanity
app.get("/api/my-schedule", async (req, res) => {

    try {

        // #sanity - Fetch all entries, ordered as set in Studio
        const entries = await sanityClient.fetch(`
            *[_type == "myScheduleEntry"] | order(order asc) {
                day,
                time,
                className
            }
        `);

        // #response - Send the entries to the frontend
        res.json(entries);

    } catch (error) {

        console.error("Error fetching My Schedule from Sanity:", error);

        res.status(500).json({
            message: "Failed to fetch My Schedule."
        });

    }

});


// #route - Search for classes and trainers by keyword
app.get("/api/search", async (req, res) => {

    try {

        // #query - Trim the keyword, empty string means "show defaults"
        const query = typeof req.query.q === "string" ? req.query.q.trim() : "";

        // #sanity - Classes matching the keyword (or the curated default three)
        const exercises = await sanityClient.fetch<any[], Record<string, string>>(`
            *[
                _type == "exercise" &&
                (
                    $query == "" && lower(name) in ["aerobics", "spinning", "weight lifting"]
                    || $query != "" && name match $query + "*"
                )
            ] | order(name asc) {
                _id,
                name,
                image
            }
        `, { query });

        // #sanity - Active trainers matching the keyword (or all active trainers)
        const trainers = await sanityClient.fetch<any[], Record<string, string>>(`
            *[
                _type == "trainer" &&
                isActive == true &&
                ($query == "" || name match $query + "*")
            ] | order(name asc) {
                _id,
                name,
                "slug": slug.current,
                profileImage,
                bio
            }
        `, { query });

        // #response - Build the search response with resolved image URLs
        const response: SearchResponse = {

            query,

            classes: exercises.map((exercise: any) => ({
                id: exercise._id,
                name: exercise.name,
                image: exercise.image
                    ? imageBuilder.image(exercise.image).width(1600).url()
                    : null,
            })),

            trainers: trainers.map((trainer: any) => ({
                id: trainer._id,
                name: trainer.name,
                slug: trainer.slug,
                profileImage: trainer.profileImage
                    ? imageBuilder.image(trainer.profileImage).width(400).url()
                    : null,
                bio: trainer.bio ?? null,
            })),

        };

        res.json(response);

    } catch (error) {

        console.error("Error fetching search results from Sanity:", error);

        res.status(500).json({
            message: "Failed to fetch search results."
        });

    }

});


// #server - Start Express API
app.listen(3000, () => {

    console.log("API running on http://localhost:3000");

});
