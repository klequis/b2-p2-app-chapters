import { createSignal } from "solid-js";
import { seedUsers } from "~/lib/api";

export default function Seed() {
    const [status, setStatus] = createSignal<string | null>(null);

    async function onSeed() {
        setStatus("Seeding...");
        try {
            const r = await seedUsers();
            if (r?.ok) setStatus("Seeded sample users to ./ .data");
            else setStatus("Unexpected response");
        } catch (e) {
            setStatus(e instanceof Error ? e.message : String(e));
        }
    }

    return (
        <div class="seed-page">
        <h3>Seed example data</h3>
        <p>Click the button to write sample users into <code>./.data</code>.</p>
        <button onClick={onSeed}>Seed users</button>
        <div style={{ "margin-top": "12px" }}>{status()}</div>
        </div>
    );
}


// Seed the users collection with example data
export const seedUsers = query(async (): Promise<{ ok: boolean }> => {
    "use server";
    const sample: User[] = [
        { id: 1, name: "Alice", admin: true, default: true },
        { id: 2, name: "Bob", admin: false },
        { id: 3, name: "Carol", admin: false },
    ];
    await setData("users", "data", sample);
    return { ok: true };
}, "seedUsers");
