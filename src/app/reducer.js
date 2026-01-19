const initialState = [{ count: 0, count2: 0 }];

const reducer = (state = initialState, action) => {
    if (!Array.isArray(state)) return state;

    return state.map((item) => {
        if (typeof item === "number") {
            switch (action.type) {
                case "INCREMENT_COUNT":
                    return item + 1;
                case "DECREMENT_COUNT":
                    return item - 1;
                case "RESET":
                    return 0;
                default:
                    return item;
            }
        }

        if (typeof item === "object" && item !== null) {
            let newItem = { ...item };

            if ("count" in item) {
                if (action.type === "INCREMENT_COUNT") newItem.count += 1;
                if (action.type === "DECREMENT_COUNT") newItem.count -= 1;
                if (action.type === "RESET") newItem.count = 0;
            }

            if ("count2" in item) {
                if (action.type === "INCREMENT_COUNT2") newItem.count2 += 1;
                if (action.type === "DECREMENT_COUNT2") newItem.count2 -= 1;
                if (action.type === "RESET") newItem.count2 = 0;
            }

            return newItem;
        }

        return item;
    });
};

export default reducer;
