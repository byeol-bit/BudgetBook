/**
 * dateList {
    date: new Date("2000-01-10").toLocaleDateString(),
    id: "2",
  }[]
 * detailList {
    2: {
       id: Date.now() + 1000,
       createAt: new Date(),
       description: "삼겹살",
       category: "식사",
       amount: 20000,
       fundsAtTheTime: 9978000,
     }[]
  }
 */
export const store = {
  currentFunds: 0,

  isFirstEdit: true,
  todayId: 1,

  dateList: [{
    date: new Date("2026-03-16").toLocaleDateString(),
    id: "1",
  }],
  detailList: {},
};

export function updateStorage() {
  sessionStorage.setItem("store", JSON.stringify(store));
}

export function initStore() {
  let storage = sessionStorage.getItem("store");
  if (!storage) {
    updateStorage();
    storage = sessionStorage.getItem("store");
  }
  console.log(storage)

  const { dateList, detailList, todayId, currentFunds, isFirstEdit } =
    JSON.parse(storage);

  store.currentFunds = currentFunds;
  store.isFirstEdit = isFirstEdit;
  store.dateList = dateList;
  store.detailList = detailList;
  store.todayId = todayId;
}

export function addNewHistory(newHistory) {
  let storage = sessionStorage.getItem("store");
  if (!storage) {
    updateStorage();
    storage = sessionStorage.getItem("store");
  }

  const { todayId } = JSON.parse(storage);

  try {
    if (store.detailList[todayId]) {
      store.detailList[todayId].push(newHistory)
    } else {
      store.detailList[todayId] = [newHistory]
    }
    store.currentFunds -= newHistory.amount;

    console.log('addNewHistory dateList', store.dateList)
    updateStorage();
    return true;
  } catch (error) {
    alert(error);
    return false;
  }
}

export function removeHistory(dateId, itemId) {
  try {
    store.detailList[dateId] = store.detailList[dateId].filter(({ id, amount }) => {
      if (id === Number(itemId)) {
        store.currentFunds += amount;
      }
      return id !== Number(itemId);
    });

    updateStorage();
    return true;
  } catch (error) {
    alert(error);
    return false;
  }
}
