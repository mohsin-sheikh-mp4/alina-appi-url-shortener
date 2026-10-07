"use client"

import Link from 'next/link'
import React, { useState } from 'react'

const Shorten = () => {
    const [url, seturl] = useState("")
    const [shorturl, setshorturl] = useState("")
    const [generated, setgenerated] = useState("")
    const [loading, setLoading] = useState(false)
    const [copied, setCopied] = useState(false)
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 })

    const handleMouseMove = (e) => {
        setMousePos({ x: e.clientX, y: e.clientY })
    }

    const generate = async (e) => {
        e.preventDefault()
        if (!url || !shorturl) return

        setLoading(true)

        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        try {
            const response = await fetch("/api/generate", requestOptions)
            const result = await response.json()
            
            if (response.ok) {
                setgenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                seturl("")   
                setshorturl("")
            }
            alert(result.message)
        } catch (error) {
            console.error(error)
        } finally {
            setLoading(false)
        }
    }

    const copyToClipboard = () => {
        if (!generated) return
        navigator.clipboard.writeText(generated)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <div 
            onMouseMove={handleMouseMove}
            className="relative min-h-[calc(100vh-4rem)] bg-gradient-to-br from-slate-950 via-purple-950 to-slate-900 text-slate-100 flex items-center justify-center px-4 py-12 overflow-hidden selection:bg-purple-500 selection:text-white"
        >
            {/* Interactive Mouse Follow Glow */}
            <div
                className="pointer-events-none fixed -inset-px transition-opacity duration-300 z-0"
                style={{
                    background: `radial-gradient(600px circle at ${mousePos.x}px ${mousePos.y}px, rgba(168, 85, 247, 0.2), transparent 80%)`,
                }}
            />

            {/* Background Glow Accents */}
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-purple-600/20 blur-[130px] rounded-full pointer-events-none" />

            {/* Card Container */}
            <div className="relative z-10 w-full max-w-lg bg-slate-900/60 border border-purple-500/20 backdrop-blur-xl rounded-2xl p-8 shadow-2xl shadow-purple-950/50 flex flex-col gap-6">
                
                <div className="text-center space-y-2">
                    <h1 className="font-extrabold text-3xl sm:text-4xl tracking-tight bg-gradient-to-r from-white via-purple-200 to-purple-400 bg-clip-text text-transparent">
                        Generate Your Short URL
                    </h1>
                    <p className="text-slate-400 text-sm">
                        Create custom, easy-to-share links in seconds.
                    </p>
                </div>

                <form onSubmit={generate} className="flex flex-col gap-4">
                    {/* Destination URL Input */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 ml-1">
                            Original URL
                        </label>
                        <input 
                            type="url" 
                            required
                            value={url} 
                            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors text-sm" 
                            placeholder="https://example.com/long-link-address" 
                            onChange={e => seturl(e.target.value)} 
                        />
                    </div>

                    {/* Preferred Alias Input */}
                    <div className="flex flex-col gap-1.5">
                        <label className="text-xs font-semibold text-slate-300 ml-1">
                            Preferred Custom Link Text
                        </label>
                        <input 
                            type="text" 
                            required
                            value={shorturl} 
                            className="w-full bg-slate-950/80 border border-slate-800 rounded-xl px-4 py-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-purple-500 transition-colors text-sm" 
                            placeholder="my-custom-slug" 
                            onChange={e => setshorturl(e.target.value)} 
                        />
                    </div>

                    
                    <button 
                        type="submit"
                        disabled={loading}
                        className="mt-2 w-full text-white bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 font-semibold rounded-xl py-3 px-5 shadow-lg shadow-purple-600/30 hover:shadow-purple-600/50 hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 disabled:opacity-50 cursor-pointer"
                    >
                        {loading ? 'Generating...' : 'Generate Link ⚡'}
                    </button>
                </form>

                
                {generated && (
                    <div className="p-4 rounded-xl bg-purple-950/40 border border-purple-500/30 flex flex-col gap-2 animate-fadeIn">
                        <span className="text-xs font-semibold text-purple-300 uppercase tracking-wider">
                            Your Shortened Link:
                        </span>
                        <div className="flex items-center justify-between gap-2 bg-slate-950/80 border border-purple-500/20 p-2.5 rounded-lg">
                            <code className="text-sm font-mono text-purple-200 truncate">
                                <Link target="_blank" href={generated} className="hover:underline">
                                    {generated}
                                </Link>
                            </code>
                            <button
                                onClick={copyToClipboard}
                                className="px-3 py-1.5 bg-purple-600 hover:bg-purple-500 text-white text-xs font-semibold rounded-md shrink-0 transition-colors"
                            >
                                {copied ? 'Copied! ✓' : 'Copy'}
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Shorten