// javascript
import React from "react";
import Button from './ui/Button.jsx';
import { Card, CardHeader, CardTitle, CardDescription } from './ui/HomeCard.jsx';

function IconSearch(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="2" />
            <path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}
function IconUsers(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M16 11a4 4 0 1 0-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M2 20c1.5-3 5-4 9-4s7.5 1 9 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function IconGamepad(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect x="2" y="7" width="20" height="10" rx="3" stroke="currentColor" strokeWidth="2" />
            <path d="M8 12h.01M6 10v4M10 11v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function IconFlag(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M5 21V5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M5 5c3-1 5-1 8 0s5 0 6-1-1 5-6 6-5-1-8 0" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function IconEdit(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 21l3-1 11-11 1-3-3 1L4 20z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M14 7l3 3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
    );
}
function IconTrash(props) {
    return (
        <svg {...props} viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path d="M3 6h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M8 6V4h8v2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M10 11v6M14 11v6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
    );
}

export default function AdminPage() {
    const placeholderUsers = [
        { id: 1, name: "Alice Example", email: "alice@example.com", role: "User" },
        { id: 2, name: "Bob Admin", email: "bob@example.com", role: "Admin" },
    ];

    const placeholderGames = [
        { id: 1, title: "Accessible Runner", platform: "Android" },
        { id: 2, title: "Tap Friends", platform: "iOS" },
    ];

    const placeholderFlags = [
        { id: 1, review: "Contains inappropriate language", game: "Tap Friends", user: "Sam" },
        { id: 2, review: "Spam / irrelevant", game: "Accessible Runner", user: "Alex" },
    ];

    return (
        <div className="w-full max-w-full space-y-10 pt-20 pb-16 px-4 sm:px-10">
            <section className="text-center">
                <h1 className="text-4xl sm:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-purple-600 to-blue-600">
                    Admin Dashboard
                </h1>
                <p className="text-muted-foreground mt-2 max-w-2xl mx-auto">
                    Manage users, games and flagged content. UI only — no functionality is added yet.
                </p>
            </section>

            <section className="grid gap-6 md:grid-cols-3">
                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-purple-100 dark:bg-purple-950 flex-shrink-0">
                                <IconUsers className="h-6 w-6 text-purple-600 dark:text-purple-400" aria-hidden="true" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <CardTitle className="truncate">Users</CardTitle>
                                <CardDescription>View, modify, or delete user accounts.</CardDescription>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <div className="relative flex-1">
                                <input aria-label="Search users" placeholder="Search users..." className="w-full rounded-md border px-3 py-2 pr-10" />
                                <IconSearch className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground pointer-events-none" aria-hidden="true" />
                            </div>
                            <Button
                                buttonText="Add User"
                                onClick={() => {}}
                                className="bg-indigo-600 text-white px-4 py-2 whitespace-nowrap hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            />
                        </div>
                    </CardHeader>

                    <div className="px-6 pb-6">
                        <div className="space-y-3">
                            {placeholderUsers.map(u => (
                                <div key={u.id} className="flex items-center justify-between rounded-md border p-3 gap-3">
                                    <div className="min-w-0">
                                        <div className="font-semibold truncate">{u.name}</div>
                                        <div className="text-sm text-muted-foreground truncate">{u.email} · {u.role}</div>
                                    </div>
                                    <div className="flex gap-2 flex-shrink-0">
                                        <button aria-label={`Edit user ${u.name}`} className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                                            <IconEdit className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> Edit
                                        </button>
                                        <button aria-label={`Delete user ${u.name}`} className="inline-flex items-center gap-2 rounded-md bg-rose-600 px-3 py-2 text-sm font-medium text-white hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2">
                                            <IconTrash className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-blue-100 dark:bg-blue-950 flex-shrink-0">
                                <IconGamepad className="h-6 w-6 text-blue-600 dark:text-blue-400" aria-hidden="true" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <CardTitle className="truncate">Games</CardTitle>
                                <CardDescription>Edit or remove games from the catalogue.</CardDescription>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <div className="relative flex-1">
                                <input aria-label="Search games" placeholder="Search games..." className="w-full rounded-md border px-3 py-2 pr-10" />
                                <IconSearch className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground pointer-events-none" aria-hidden="true" />
                            </div>
                            <Button
                                buttonText="Add Game"
                                onClick={() => {}}
                                className="bg-indigo-600 text-white px-4 py-2 whitespace-nowrap hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
                            />
                        </div>
                    </CardHeader>

                    <div className="px-6 pb-6">
                        <div className="space-y-3">
                            {placeholderGames.map(g => (
                                <div key={g.id} className="flex items-center justify-between rounded-md border p-3 gap-3">
                                    <div className="min-w-0">
                                        <div className="font-semibold truncate">{g.title}</div>
                                        <div className="text-sm text-muted-foreground truncate">{g.platform}</div>
                                    </div>
                                    <div className="flex gap-2 flex-shrink-0">
                                        <button aria-label={`Edit game ${g.title}`} className="inline-flex items-center gap-2 rounded-md bg-emerald-600 px-3 py-2 text-sm font-medium text-white hover:bg-emerald-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2">
                                            <IconEdit className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> Edit
                                        </button>
                                        <button aria-label={`Delete game ${g.title}`} className="inline-flex items-center gap-2 rounded-md bg-rose-600 px-3 py-2 text-sm font-medium text-white hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2">
                                            <IconTrash className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> Delete
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>

                <Card>
                    <CardHeader className="pb-4">
                        <div className="flex items-start gap-4">
                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-red-100 dark:bg-red-950 flex-shrink-0">
                                <IconFlag className="h-6 w-6 text-red-600 dark:text-red-400" aria-hidden="true" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <CardTitle className="truncate">Flagged Reviews</CardTitle>
                                <CardDescription>Review and act on content flagged by the community.</CardDescription>
                            </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2">
                            <div className="relative flex-1">
                                <input aria-label="Search flagged reviews" placeholder="Search flags..." className="w-full rounded-md border px-3 py-2 pr-10" />
                                <IconSearch className="absolute right-3 top-2.5 h-5 w-5 text-muted-foreground pointer-events-none" aria-hidden="true" />
                            </div>
                        </div>
                    </CardHeader>

                    <div className="px-6 pb-6">
                        <div className="space-y-3">
                            {placeholderFlags.map(f => (
                                <div key={f.id} className="flex items-center justify-between rounded-md border p-3 gap-3">
                                    <div className="min-w-0 max-w-full">
                                        <div className="font-semibold truncate">{f.review}</div>
                                        <div className="text-sm text-muted-foreground truncate">{f.game} · flagged by {f.user}</div>
                                    </div>
                                    <div className="flex gap-2 flex-shrink-0">
                                        <button aria-label={`View review ${f.id}`} className="inline-flex items-center gap-2 rounded-md bg-slate-50 px-3 py-2 text-sm font-medium text-slate-900 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-slate-300 focus:ring-offset-2">
                                            View
                                        </button>
                                        <button aria-label={`Remove review ${f.id}`} className="inline-flex items-center gap-2 rounded-md bg-rose-600 px-3 py-2 text-sm font-medium text-white hover:bg-rose-700 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2">
                                            <IconTrash className="h-4 w-4 flex-shrink-0" aria-hidden="true" /> Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </Card>
            </section>
        </div>
    );
}
