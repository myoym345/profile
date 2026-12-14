function greet() {
    const name = document.getElementById("guest-name").value;

    document.getElementById("reply").textContent =
        name + "さん、こんにちは！ 好きなものの欄も見ていってください。";
}

const favorites = [
    { name: "ねこ", comment: "かわいい動物" },
    { name: "ラーメン", comment: "おいしい食べ物" },
    { name: "音楽", comment: "好きな曲を聴く" },
    { name: "test", comment: "テスト用" }
];

// ① 入力欄に打った言葉を受け取る
// ② おすすめ一覧を空にする
// ③ おすすめを1つずつ確認する
// ④ 名前か一言に入力した言葉が含まれていたらカードを追加する
function showFavorites() {
    const word = document.getElementById("filter-word").value;

    document.getElementById("recommend").textContent = "";

    for (const item of favorites) {
        if (item.name.includes(word) || item.comment.includes(word)) {
            const card = document.createElement("div");

            const title = document.createElement("h3");
            title.textContent = item.name;

            const description = document.createElement("p");
            description.textContent = item.comment;

            card.appendChild(title);
            card.appendChild(description);

            document.getElementById("recommend").appendChild(card);
        }
    }
}

// 最初に一覧を表示する
showFavorites();

// 入力欄に文字が打たれるたびに一覧を更新する
document.getElementById("filter-word").addEventListener("input", showFavorites);