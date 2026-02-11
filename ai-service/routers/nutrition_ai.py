"""Nutrition AI router — personalized meal suggestions."""

import os
from fastapi import APIRouter
from pydantic import BaseModel

router = APIRouter()

# Nutrient targets by trimester (daily)
NUTRIENT_TARGETS = {
    1: {"calories": 1800, "protein_g": 71, "iron_mg": 27, "calcium_mg": 1000, "folic_acid_mcg": 600, "dha_mg": 200},
    2: {"calories": 2200, "protein_g": 71, "iron_mg": 27, "calcium_mg": 1000, "folic_acid_mcg": 600, "dha_mg": 200},
    3: {"calories": 2400, "protein_g": 71, "iron_mg": 27, "calcium_mg": 1000, "folic_acid_mcg": 600, "dha_mg": 200},
}

MEAL_SUGGESTIONS = {
    "BREAKFAST": [
        {"name": "Spinach & Feta Omelette", "calories": 350, "protein_g": 24, "iron_mg": 4.5, "ingredients": "Eggs, spinach, feta, whole wheat toast"},
        {"name": "Berry Overnight Oats", "calories": 320, "protein_g": 12, "iron_mg": 3.2, "ingredients": "Oats, Greek yogurt, mixed berries, chia seeds, honey"},
        {"name": "Avocado Toast with Egg", "calories": 380, "protein_g": 18, "iron_mg": 2.8, "ingredients": "Whole grain bread, avocado, poached egg, tomato"},
    ],
    "LUNCH": [
        {"name": "Salmon & Quinoa Bowl", "calories": 520, "protein_g": 35, "iron_mg": 4.0, "ingredients": "Grilled salmon, quinoa, roasted vegetables, lemon dressing"},
        {"name": "Lentil & Vegetable Soup", "calories": 380, "protein_g": 18, "iron_mg": 6.5, "ingredients": "Red lentils, carrots, tomatoes, spinach, cumin"},
        {"name": "Chicken Caesar Wrap", "calories": 450, "protein_g": 30, "iron_mg": 2.5, "ingredients": "Grilled chicken, romaine, parmesan, whole wheat tortilla"},
    ],
    "DINNER": [
        {"name": "Lean Beef Stir-fry", "calories": 480, "protein_g": 32, "iron_mg": 5.8, "ingredients": "Lean beef, broccoli, bell peppers, brown rice, ginger"},
        {"name": "Baked Cod with Sweet Potato", "calories": 420, "protein_g": 28, "iron_mg": 2.0, "ingredients": "Cod fillet, sweet potato, green beans, lemon herb sauce"},
        {"name": "Chickpea & Vegetable Curry", "calories": 400, "protein_g": 16, "iron_mg": 4.5, "ingredients": "Chickpeas, coconut milk, spinach, tomatoes, turmeric, rice"},
    ],
    "SNACK": [
        {"name": "Greek Yogurt Parfait", "calories": 200, "protein_g": 15, "iron_mg": 0.5, "ingredients": "Greek yogurt, granola, fresh fruits, honey"},
        {"name": "Trail Mix", "calories": 180, "protein_g": 6, "iron_mg": 1.8, "ingredients": "Almonds, walnuts, dried apricots, dark chocolate chips"},
        {"name": "Apple & Peanut Butter", "calories": 220, "protein_g": 7, "iron_mg": 0.6, "ingredients": "Apple slices, natural peanut butter"},
    ],
}


class NutritionRequest(BaseModel):
    pregnancy_week: int
    dietary_restrictions: list[str] | None = None
    allergies: list[str] | None = None
    meal_type: str | None = None  # BREAKFAST, LUNCH, DINNER, SNACK


class MealSuggestion(BaseModel):
    meal_name: str
    meal_type: str
    calories: int
    protein_g: float
    iron_mg: float
    ingredients: str
    tip: str | None = None


class NutritionResponse(BaseModel):
    daily_targets: dict
    trimester: int
    suggestions: list[MealSuggestion]
    tip_of_the_day: str


@router.post("/suggest", response_model=NutritionResponse)
async def suggest_nutrition(data: NutritionRequest):
    """Generate personalized nutrition suggestions for the current pregnancy stage."""
    trimester = 1 if data.pregnancy_week <= 12 else (2 if data.pregnancy_week <= 27 else 3)
    targets = NUTRIENT_TARGETS[trimester]

    suggestions = []
    meal_types = [data.meal_type] if data.meal_type else ["BREAKFAST", "LUNCH", "DINNER", "SNACK"]

    for mt in meal_types:
        meals = MEAL_SUGGESTIONS.get(mt, [])
        # Filter by allergies
        if data.allergies:
            meals = [m for m in meals if not any(a.lower() in m["ingredients"].lower() for a in data.allergies)]
        if meals:
            meal = meals[0]  # In production, randomize or use ML ranking
            suggestions.append(MealSuggestion(
                meal_name=meal["name"],
                meal_type=mt,
                calories=meal["calories"],
                protein_g=meal["protein_g"],
                iron_mg=meal["iron_mg"],
                ingredients=meal["ingredients"],
                tip=_get_meal_tip(mt, trimester),
            ))

    tip = _get_daily_tip(trimester, data.pregnancy_week)

    return NutritionResponse(
        daily_targets=targets,
        trimester=trimester,
        suggestions=suggestions,
        tip_of_the_day=tip,
    )


def _get_meal_tip(meal_type: str, trimester: int) -> str:
    tips = {
        "BREAKFAST": "Start your day with protein to combat morning sickness 🌅",
        "LUNCH": "Include leafy greens for iron and folate 🥬",
        "DINNER": "Pair iron-rich foods with vitamin C for better absorption 🍊",
        "SNACK": "Keep healthy snacks nearby to maintain energy levels 🥜",
    }
    return tips.get(meal_type, "")


def _get_daily_tip(trimester: int, week: int) -> str:
    tips = {
        1: "During trimester 1, focus on folic acid (600mcg/day) to support neural tube development. Small frequent meals help with nausea 🌸",
        2: "Trimester 2 is growth time! Increase calcium and vitamin D intake. Your baby's bones are forming 🦴",
        3: "In trimester 3, you need extra calories (~300/day more). Focus on omega-3 DHA for brain development 🧠",
    }
    return tips.get(trimester, "Stay hydrated and eat a rainbow of fruits and vegetables! 🌈")
