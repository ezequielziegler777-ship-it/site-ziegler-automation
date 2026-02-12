"use client";

import { useEffect, useState } from "react";

export default function NetworkAnimation() {
    const [nodes] = useState(() =>
        Array.from({ length: 12 }, (_, i) => ({
            id: i,
            x: Math.random() * 100,
            y: Math.random() * 100,
            delay: Math.random() * 2,
        }))
    );

    return (
        <div className="absolute inset-0 overflow-hidden opacity-30">
            <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                <defs>
                    <radialGradient id="nodeGradient">
                        <stop offset="0%" stopColor="#C2410C" stopOpacity="0.8" />
                        <stop offset="50%" stopColor="#3B82F6" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
                    </radialGradient>

                    <filter id="glow">
                        <feGaussianBlur stdDeviation="3" result="coloredBlur" />
                        <feMerge>
                            <feMergeNode in="coloredBlur" />
                            <feMergeNode in="SourceGraphic" />
                        </feMerge>
                    </filter>
                </defs>

                {/* Connection lines */}
                {nodes.map((node, i) =>
                    nodes.slice(i + 1).map((targetNode, j) => {
                        const distance = Math.sqrt(
                            Math.pow(node.x - targetNode.x, 2) +
                            Math.pow(node.y - targetNode.y, 2)
                        );

                        if (distance < 30) {
                            return (
                                <line
                                    key={`${i}-${j}`}
                                    x1={`${node.x}%`}
                                    y1={`${node.y}%`}
                                    x2={`${targetNode.x}%`}
                                    y2={`${targetNode.y}%`}
                                    stroke="url(#nodeGradient)"
                                    strokeWidth="1"
                                    opacity="0.3"
                                >
                                    <animate
                                        attributeName="opacity"
                                        values="0.1;0.4;0.1"
                                        dur={`${3 + Math.random() * 2}s`}
                                        repeatCount="indefinite"
                                    />
                                </line>
                            );
                        }
                        return null;
                    })
                )}

                {/* Nodes */}
                {nodes.map((node) => (
                    <g key={node.id}>
                        <circle
                            cx={`${node.x}%`}
                            cy={`${node.y}%`}
                            r="4"
                            fill="url(#nodeGradient)"
                            filter="url(#glow)"
                        >
                            <animate
                                attributeName="r"
                                values="3;6;3"
                                dur="3s"
                                begin={`${node.delay}s`}
                                repeatCount="indefinite"
                            />
                            <animate
                                attributeName="opacity"
                                values="0.5;1;0.5"
                                dur="3s"
                                begin={`${node.delay}s`}
                                repeatCount="indefinite"
                            />
                        </circle>
                    </g>
                ))}
            </svg>
        </div>
    );
}
