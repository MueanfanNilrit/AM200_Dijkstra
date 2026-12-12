// =====================================
// 1. กำหนดตำแหน่งของจุดยอดบนแผนที่
// =====================================

const nodes = {
    A: { x: 100, y: 100 },
    B: { x: 300, y: 70 },
    C: { x: 220, y: 210 },
    D: { x: 420, y: 190 },
    E: { x: 550, y: 100 },
    F: { x: 570, y: 320 }
};

const vertices = Object.keys(nodes);

// =====================================
// 2. สร้างกราฟและกำหนดน้ำหนักเส้นเชื่อม
// =====================================

const edges = [
    ["A", "B", 4],
    ["A", "C", 2],
    ["A", "D", 7],
    ["B", "C", 1],
    ["B", "D", 5],
    ["B", "E", 8],
    ["C", "D", 3],
    ["C", "E", 6],
    ["C", "F", 9],
    ["D", "E", 2],
    ["D", "F", 5],
    ["E", "F", 3]
];

// สร้าง Adjacency List
const graph = {};

vertices.forEach(vertex => {
    graph[vertex] = [];
});

// กราฟแบบไม่มีทิศทาง
edges.forEach(([from, to, weight]) => {
    graph[from].push({ node: to, weight: weight });
    graph[to].push({ node: from, weight: weight });
});

// =====================================
// 3. วาดแผนที่และเส้นเชื่อม
// =====================================

const map = document.getElementById("map");

function drawMap(path = []) {

    map.innerHTML = "";

    // วาดเส้นเชื่อม
    edges.forEach(([from, to, weight]) => {

        const x1 = nodes[from].x;
        const y1 = nodes[from].y;
        const x2 = nodes[to].x;
        const y2 = nodes[to].y;

        const line = document.createElementNS(
            "http://www.w3.org/2000/svg", "line"
        );

        line.setAttribute("x1", x1);
        line.setAttribute("y1", y1);
        line.setAttribute("x2", x2);
        line.setAttribute("y2", y2);

        const isActive = path.some((vertex, index) => {
            return index < path.length - 1 &&
                ((vertex === from && path[index + 1] === to) ||
                 (vertex === to && path[index + 1] === from));
        });

        line.setAttribute(
            "class",
            isActive ? "edge active" : "edge"
        );

        map.appendChild(line);

        // แสดงน้ำหนักของเส้น
        const label = document.createElementNS(
            "http://www.w3.org/2000/svg", "text"
        );

        label.setAttribute("x", (x1 + x2) / 2);
        label.setAttribute("y", (y1 + y2) / 2 - 8);
        label.setAttribute("class", "edge-label");
        label.textContent = weight;

        map.appendChild(label);
    });

    // วาดจุดยอด
    vertices.forEach(vertex => {

        const circle = document.createElementNS(
            "http://www.w3.org/2000/svg", "circle"
        );

        circle.setAttribute("cx", nodes[vertex].x);
        circle.setAttribute("cy", nodes[vertex].y);
        circle.setAttribute("r", 23);

        circle.setAttribute(
            "class",
            path.includes(vertex) ? "node active" : "node"
        );

        map.appendChild(circle);

        // แสดงชื่อจุดยอด
        const label = document.createElementNS(
            "http://www.w3.org/2000/svg", "text"
        );

        label.setAttribute("x", nodes[vertex].x);
        label.setAttribute("y", nodes[vertex].y);
        label.setAttribute("class", "node-label");
        label.textContent = vertex;

        map.appendChild(label);
    });
}

// =====================================
// 4. Dijkstra's Algorithm
// =====================================

function dijkstra(start, end) {

    const distance = {};
    const previous = {};
    const visited = new Set();

    // กำหนดระยะทางเริ่มต้นเป็น Infinity
    vertices.forEach(vertex => {
        distance[vertex] = Infinity;
        previous[vertex] = null;
    });

    distance[start] = 0;

    while (visited.size < vertices.length) {

        let current = null;
        let minDistance = Infinity;

        // เลือกจุดที่มีระยะทางน้อยที่สุด
        vertices.forEach(vertex => {

            if (!visited.has(vertex) &&
                distance[vertex] < minDistance) {

                minDistance = distance[vertex];
                current = vertex;
            }
        });

        // ไม่มีเส้นทางไปยังจุดที่เหลือ
        if (current === null) {
            break;
        }

        // เจอจุดปลายทางแล้ว
        if (current === end) {
            break;
        }

        visited.add(current);

        // ตรวจสอบจุดที่เชื่อมต่อกับ current
        graph[current].forEach(edge => {

            const neighbor = edge.node;
            const newDistance =
                distance[current] + edge.weight;

            if (!visited.has(neighbor) &&
                newDistance < distance[neighbor]) {

                distance[neighbor] = newDistance;
                previous[neighbor] = current;
            }
        });
    }

    // สร้างเส้นทางย้อนกลับจากปลายทาง
    const path = [];

    if (distance[end] !== Infinity) {

        let current = end;

        while (current !== null) {
            path.unshift(current);
            current = previous[current];
        }
    }

    return {
        distance: distance[end],
        path: path
    };
}

// =====================================
// 5. รับค่าจากผู้ใช้และแสดงผล
// =====================================

const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
const findButton = document.getElementById("findRoute");
const result = document.getElementById("result");

drawMap();

const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
const findButton = document.getElementById("findRoute");
const result = document.getElementById("result");

const againPanel = document.getElementById("againPanel");
const yesAgain = document.getElementById("yesAgain");
const noAgain = document.getElementById("noAgain");

// วาดแผนที่เริ่มต้น
drawMap();

// ค้นหาเส้นทาง
const startSelect = document.getElementById("start");
const endSelect = document.getElementById("end");
const findButton = document.getElementById("findRoute");
const result = document.getElementById("result");

const againPanel = document.getElementById("againPanel");
const yesAgain = document.getElementById("yesAgain");
const noAgain = document.getElementById("noAgain");

// วาดแผนที่เริ่มต้น
drawMap();

// ค้นหาเส้นทาง
findButton.addEventListener("click", function () {

    const start = startSelect.value;
    const end = endSelect.value;

    if (start === end) {

        result.innerHTML = `
            <h2>ผลลัพธ์</h2>
            <p>ต้นทางและปลายทางเป็นจุดเดียวกัน</p>
            <p class="distance">ระยะทาง 0 กิโลเมตร</p>
            <p class="path">${start}</p>
        `;

        drawMap([start]);

    } else {

        const answer = dijkstra(start, end);

        if (answer.distance === Infinity) {

            result.innerHTML = `
                <h2>ผลลัพธ์</h2>
                <p>ไม่พบเส้นทางระหว่างจุดที่เลือก</p>
            `;

            drawMap();

        } else {

            result.innerHTML = `
                <h2>ผลลัพธ์</h2>
                <p>จุดต้นทาง: ${start}</p>
                <p>จุดปลายทาง: ${end}</p>
                <p>เส้นทางที่สั้นที่สุด:</p>
                <p class="path">
                    ${answer.path.join(" → ")}
                </p>
                <p>ระยะทางรวม:</p>
                <p class="distance">
                    ${answer.distance} กิโลเมตร
                </p>
            `;

            drawMap(answer.path);
        }
    }

    // แสดงปุ่มถามหลังจากแสดงผลลัพธ์แล้ว
    againPanel.hidden = false;

    // ซ่อนปุ่มค้นหาเดิมระหว่างรอคำตอบ
    findButton.hidden = true;
});

// ถ้าต้องการค้นหาเส้นทางอื่น
yesAgain.addEventListener("click", function () {

    startSelect.value = "A";
    endSelect.value = "F";

    drawMap();

    result.innerHTML = `
        <h2>ผลลัพธ์</h2>
        <p>กรุณาเลือกต้นทางและปลายทางใหม่</p>
    `;

    againPanel.hidden = true;
    findButton.hidden = false;
});

// ถ้าไม่ต้องการค้นหาอีก
noAgain.addEventListener("click", function () {

    againPanel.hidden = true;

    result.innerHTML += `
        <hr>
        <p>ขอบคุณที่ใช้บริการระบบ GPS</p>
    `;

    startSelect.disabled = true;
    endSelect.disabled = true;
    findButton.disabled = true;
});