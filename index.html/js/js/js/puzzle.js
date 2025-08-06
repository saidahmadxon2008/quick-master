const imageOptions = {
    nature: "https://picsum.photos/id/1018/300/300",
    animals: "https://picsum.photos/id/1025/300/300",
    people: "https://picsum.photos/id/1005/300/300"
  };
  
  let pieces = [];
  let selectedIndex = null;
  
  function startPuzzle() {
    const category = document.getElementById("img-select").value;
    const imageUrl = imageOptions[category];
    pieces = Array.from({ length: 9 }, (_, i) => i).sort(() => Math.random() - 0.5);
    const board = document.getElementById("puzzle-board");
    board.innerHTML = "";
  
    pieces.forEach((num, idx) => {
      const tile = document.createElement("div");
      tile.classList.add("tile");
      tile.style.backgroundImage = `url('${imageUrl}')`;
      tile.style.backgroundPosition = `${-(num % 3) * 100}px ${-Math.floor(num / 3) * 100}px`;
      tile.dataset.index = idx;
      tile.onclick = () => swapTile(idx);
      board.appendChild(tile);
    });
  
    document.getElementById("puzzle-status").textContent = "";
  }
  
  function swapTile(i) {
    if (selectedIndex === null) {
      selectedIndex = i;
    } else {
      [pieces[selectedIndex], pieces[i]] = [pieces[i], pieces[selectedIndex]];
      selectedIndex = null;
      redraw();
      checkWin();
    }
  }
  
  function redraw() {
    const category = document.getElementById("img-select").value;
    const imageUrl = imageOptions[category];
    const board = document.getElementById("puzzle-board");
    board.innerHTML = "";
  
    pieces.forEach((num, idx) => {
      const tile = document.createElement("div");
      tile.classList.add("tile");
      tile.style.backgroundImage = `url('${imageUrl}')`;
      tile.style.backgroundPosition = `${-(num % 3) * 100}px ${-Math.floor(num / 3) * 100}px`;
      tile.dataset.index = idx;
      tile.onclick = () => swapTile(idx);
      board.appendChild(tile);
    });
  }
  
  function checkWin() {
    if (pieces.every((val, idx) => val === idx)) {
      document.getElementById("puzzle-status").textContent = "🎉 Tabriklaymiz! To‘g‘ri yig‘dingiz!";
    }
  }
  