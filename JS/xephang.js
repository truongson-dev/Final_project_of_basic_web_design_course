// Dữ liệu giả lập (thêm URL hình ảnh cho cầu thủ và thủ môn)
const teams = [
  { rank: 1, name: "FC Sài Gòn", matches: 10, wins: 8, draws: 1, losses: 1, points: 25 },
  { rank: 2, name: "Hà Nội United", matches: 10, wins: 7, draws: 2, losses: 1, points: 23 },
  { rank: 3, name: "Đà Nẵng FC", matches: 10, wins: 5, draws: 3, losses: 2, points: 18 },
  { rank: 4, name: "Bình Dương Stars", matches: 10, wins: 4, draws: 2, losses: 4, points: 14 },
  { rank: 5, name: "Cần Thơ FC", matches: 10, wins: 2, draws: 2, losses: 6, points: 8 }
];

const players = [
  { name: "Châu Bảo", team: "FC Sài Gòn", goals: 12, assists: 5, image: "/img/Châu Bảo (12.10.2005).jpg" },
  { name: "Lê Văn Viên", team: "Hà Nội United", goals: 9, assists: 7, image: "/img/Lê Văn Viên (25.06.2006).jpg" },
  { name: "Phùng Vĩ Thái", team: "Đà Nẵng FC", goals: 7, assists: 4, image: "/img/Phùng Vĩ Thái (22.03.2006).jpg" }
];

const goalkeepers = [
  { name: "Nguyễn Văn Huy Tuân", team: "FC Sài Gòn", cleanSheets: 6, saves: 25, image: "/img/Nguyễn Văn Huy Tuân (12.12.2001).jpg" },
  { name: "Nguyễn Đức Định", team: "Hà Nội United", cleanSheets: 5, saves: 20, image: "/img/Nguyễn Đức Định (20.06.2006).jpg" },
  { name: "Trương Thanh Sơn ", team: "Đà Nẵng FC", cleanSheets: 4, saves: 18, image: "/img/son.jpg" }
];

// Hiển thị bảng xếp hạng đội bóng với cúp cho top 3
const teamTableBody = document.getElementById("teamTableBody");
teams.forEach(team => {
  const row = document.createElement("tr");
  let bgColor = "bg-white";
  let trophy = "";
  if (team.rank === 1) {
    bgColor = "bg-yellow-50";
    trophy = '<i class="fas fa-trophy text-yellow-500 mr-2"></i>';
  } else if (team.rank === 2) {
    bgColor = "bg-gray-100";
    trophy = '<i class="fas fa-trophy text-gray-400 mr-2"></i>';
  } else if (team.rank === 3) {
    bgColor = "bg-orange-50";
    trophy = '<i class="fas fa-trophy text-orange-400 mr-2"></i>';
  }
  row.className = `hover:bg-blue-50 transition ${bgColor}`;
  row.innerHTML = `
    <td class="p-4 font-bold text-lg">${trophy}${team.rank}</td>
    <td class="p-4 font-semibold">${team.name}</td>
    <td class="p-4 text-center">${team.matches}</td>
    <td class="p-4 text-center">${team.wins}</td>
    <td class="p-4 text-center">${team.draws}</td>
    <td class="p-4 text-center">${team.losses}</td>
    <td class="p-4 text-center font-bold text-blue-700">${team.points}</td>
  `;
  teamTableBody.appendChild(row);
});

// Hiển thị cầu thủ xuất sắc với hình ảnh
const topPlayers = document.getElementById("topPlayers");
players.forEach(player => {
  const card = document.createElement("div");
  card.className = "bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border-2 border-blue-100";
  card.innerHTML = `
    <img src="${player.image}" alt="${player.name}" class="w-full h-48 object-cover rounded-xl shadow-md mb-4 border-4 border-blue-200">
    <div>
      <h3 class="text-xl font-semibold text-gray-800">${player.name}</h3>
      <p class="text-gray-600">${player.team}</p>
      <div class="flex justify-between mt-4">
        <span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-bold shadow">${player.goals} Bàn thắng</span>
        <span class="bg-yellow-100 text-yellow-700 px-3 py-1 rounded-full font-bold shadow">${player.assists} Kiến tạo</span>
      </div>
    </div>
  `;
  topPlayers.appendChild(card);
});

// Hiển thị thủ môn xuất sắc với hình ảnh
const topGoalkeepers = document.getElementById("topGoalkeepers");
goalkeepers.forEach(goalkeeper => {
  const card = document.createElement("div");
  card.className = "bg-white p-6 rounded-2xl shadow-xl hover:shadow-2xl transition transform hover:-translate-y-2 border-2 border-blue-100";
  card.innerHTML = `
    <img src="${goalkeeper.image}" alt="${goalkeeper.name}" class="w-full h-48 object-cover rounded-xl shadow-md mb-4 border-4 border-blue-200">
    <div>
      <h3 class="text-xl font-semibold text-gray-800">${goalkeeper.name}</h3>
      <p class="text-gray-600">${goalkeeper.team}</p>
      <div class="flex justify-between mt-4">
        <span class="bg-green-100 text-green-700 px-3 py-1 rounded-full font-bold shadow">${goalkeeper.cleanSheets} Sạch lưới</span>
        <span class="bg-purple-100 text-purple-700 px-3 py-1 rounded-full font-bold shadow">${goalkeeper.saves} Cứu thua</span>
      </div>
    </div>
  `;
  topGoalkeepers.appendChild(card);
});