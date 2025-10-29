import { Skiper58, TextRoll } from "@/components/ui/skiper-ui/skiper58";
import React from "react";

const page = () => {
    return (
        <div>
            <h1 className="text-4xl font-bold text-center mb-20">
                Welcome to Skipper UI using Next.js
            </h1>
            <Skiper58 />

            <div className="text-4xl uppercase font-bold text-center flex flex-col gap-3">
                <TextRoll className="text-5xl">Home</TextRoll>
                <TextRoll className="text-5xl">About</TextRoll>
                <TextRoll className="text-5xl">projects</TextRoll>
            </div>
        </div>
    );
};

export default page;
