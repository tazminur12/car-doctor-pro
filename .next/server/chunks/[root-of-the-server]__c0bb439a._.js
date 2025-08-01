module.exports = {

"[project]/.next-internal/server/app/api/admin/requests/route/actions.js [app-rsc] (server actions loader, ecmascript)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
}}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}}),
"[externals]/mongodb [external] (mongodb, cjs)": ((__turbopack_context__) => {

var { m: module, e: exports } = __turbopack_context__;
{
const mod = __turbopack_context__.x("mongodb", () => require("mongodb"));

module.exports = mod;
}}),
"[project]/src/lib/dbConnect.js [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "collectionNameObj": ()=>collectionNameObj,
    "default": ()=>dbConnect
});
var __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/mongodb [external] (mongodb, cjs)");
;
const collectionNameObj = {
    servicesCollection: "test_services",
    userCollection: "test_user",
    checkoutCollection: "test_checkout",
    usersCollection: "users" // New collection for user authentication
};
function dbConnect(collectionName) {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        console.error('MONGODB_URI is not defined in environment variables');
        throw new Error('MONGODB_URI is not defined in environment variables');
    }
    console.log('Connecting to MongoDB with URI:', uri.substring(0, 20) + '...');
    // Use basic connection options that work with all MongoDB driver versions
    const clientOptions = {
        serverApi: {
            version: __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__["ServerApiVersion"].v1,
            strict: true,
            deprecationErrors: true
        },
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 10000,
        socketTimeoutMS: 45000
    };
    const client = new __TURBOPACK__imported__module__$5b$externals$5d2f$mongodb__$5b$external$5d$__$28$mongodb$2c$__cjs$29$__["MongoClient"](uri, clientOptions);
    try {
        const dbName = process.env.DB_NAME || 'car-doctor-pro';
        console.log('Using database:', dbName);
        const db = client.db(dbName);
        const collection = db.collection(collectionName);
        console.log('Successfully connected to collection:', collectionName);
        return collection;
    } catch (error) {
        console.error('Database connection error:', error);
        throw error;
    }
}
}),
"[project]/src/app/api/admin/requests/route.js [app-route] (ecmascript)": ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s({
    "GET": ()=>GET
});
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dbConnect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/dbConnect.js [app-route] (ecmascript)");
;
;
async function GET() {
    try {
        const checkoutCollection = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dbConnect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$dbConnect$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["collectionNameObj"].checkoutCollection);
        // Fetch all requests from MongoDB
        const requests = await checkoutCollection.find({}).toArray();
        // Convert ObjectIds to strings for serialization
        const serializedRequests = requests.map((request)=>({
                ...request,
                _id: request._id.toString()
            }));
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            requests: serializedRequests
        });
    } catch (error) {
        console.error("Error fetching requests:", error);
        // Fallback data for testing
        const fallbackRequests = [
            {
                _id: "1",
                serviceTitle: "Engine Oil Change",
                servicePrice: 50,
                customerName: "John Doe",
                customerEmail: "john@example.com",
                customerPhone: "+1234567890",
                customerAddress: "123 Main St, City, State",
                appointmentDate: "2024-01-15",
                appointmentTime: "10:00 AM",
                status: "pending",
                createdAt: new Date().toISOString()
            },
            {
                _id: "2",
                serviceTitle: "Brake Service",
                servicePrice: 120,
                customerName: "Jane Smith",
                customerEmail: "jane@example.com",
                customerPhone: "+1234567891",
                customerAddress: "456 Oak Ave, City, State",
                appointmentDate: "2024-01-16",
                appointmentTime: "2:00 PM",
                status: "approved",
                createdAt: new Date().toISOString()
            },
            {
                _id: "3",
                serviceTitle: "Tire Rotation",
                servicePrice: 30,
                customerName: "Mike Johnson",
                customerEmail: "mike@example.com",
                customerPhone: "+1234567892",
                customerAddress: "789 Pine Rd, City, State",
                appointmentDate: "2024-01-14",
                appointmentTime: "11:30 AM",
                status: "completed",
                createdAt: new Date().toISOString()
            }
        ];
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            requests: fallbackRequests,
            message: "Using fallback data due to database error"
        });
    }
}
}),

};

//# sourceMappingURL=%5Broot-of-the-server%5D__c0bb439a._.js.map