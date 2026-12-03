"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const fs = __importStar(require("fs"));
const path = __importStar(require("path"));
const cors_1 = __importDefault(require("cors"));
let counter = -1;
const COUNTER_FILE = path.resolve(process.env.HOME ?? '.' + '/.local/share/form-generator', 'counter.txt');
function saveCounter() {
    try {
        fs.mkdirSync(path.dirname(COUNTER_FILE), { recursive: true });
        fs.writeFileSync(COUNTER_FILE, String(counter), 'utf8');
    }
    catch (err) {
        console.error('Failed to write counter.txt:', err);
        console.log('Counter value that failed to save:', counter);
    }
}
try {
    const raw = fs.readFileSync(COUNTER_FILE, 'utf8').trim();
    const parsed = parseInt(raw);
    console.log(`Loaded counter value: ${parsed} from ${COUNTER_FILE}`);
    if (!Number.isNaN(parsed)) {
        counter = parsed;
    }
    else {
        console.warn('counter.txt does not contain a valid number; defaulting to 0');
        fs.copyFileSync(COUNTER_FILE, COUNTER_FILE + '.bak'); // backup the invalid file just in case
        saveCounter(); // override the invalid file with 0
    }
}
catch (err) {
    if (err.code === 'ENOENT') {
        console.warn('counter.txt not found; starting counter at 0');
        saveCounter();
    }
    else {
        console.error('Error reading counter.txt:', err);
    }
}
// serve counter at /counter endpoint and /increment to incremement with ratelimit
const app = (0, express_1.default)();
app.get('/counter', (0, cors_1.default)(), (req, res) => {
    res.send(String(counter));
});
app.post('/increment', (req, res) => {
    counter++;
    saveCounter();
    res.send(String(counter));
});
app.use(express_1.default.static(path.resolve(process.cwd(), 'dist')));
app.use((req, res) => {
    res.sendFile(path.join(path.resolve(process.cwd(), 'dist'), 'index.html'));
});
const PORT = process.env.PORT || 4747;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
