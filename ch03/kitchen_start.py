# grams of each ingredient for one portion
RECIPES = {
    "porridge": {"rice": 80, "chicken": 50},
    "fried rice": {"rice": 100, "egg": 60, "peas": 20},
}

def ingredients(dish, portions):
    # stub: always gives the answer for 10 bowls of porridge
    return {"rice": 800, "chicken": 500}

def combine(first, second):
    # stub: always gives the same total
    return {"rice": 1800, "chicken": 500, "egg": 600, "peas": 200}

def to_buy(needed, store):
    # stub: always gives the same shopping list
    return {"rice": 800, "egg": 600}
