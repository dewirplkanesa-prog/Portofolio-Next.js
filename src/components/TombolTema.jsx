"use client";
import { useState, useEffect } from "react";
import { Button } from "./ui/button";

export default function TombolTema() {
    const [gelap, setGelap] = useState(false);

    useEffect(() => {
        const tema = localStorage.getItem("tema");

        if (tema === "gelap") { document.documentElement.classList.add("dark");
        }

    }, []);

    function gantiTema() {
        const html = document.documentElement;

        if(html.classList.contains("dark")) {
            html.classList.remove("dark");
            setGelap(false);
            localStorage.setItem("tema", "terang")
        }

        else {
            html.classList.add("dark");
            setGelap(true);
            localStorage.setItem("tema", "gelap");
        }
    }

    return (
        <Button variant="outline"
        onClick={gantiTema}
        className="border-white text-white bg-transparent hover:bg-aksen hover:text-white">
            {gelap ? "Mode Terang" : "Mode Gelap"}
        </Button>
    );
}