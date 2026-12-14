import React from 'react';
import { ToolId } from '../../data/tools';
import {
  DogAgeCalculator,
  CatAgeCalculator,
  PetBcsEstimator,
  DogCalorieCalculator,
  CatCalorieCalculator,
  PetWaterIntakeEstimator,
} from './HealthNutritionTools';
import {
  DogFoodQuantityCalculator,
  CatFoodQuantityCalculator,
  PetFeedingSchedulePlanner,
  PuppyGrowthTracker,
  KittenGrowthTracker,
  PetWeightTracker,
} from './CarePlanningTools';
import {
  MonthlyPetExpenseCalculator,
  AnnualPetCostCalculator,
  PetAdoptionBudgetCalculator,
  PetVaccinationPlanner,
  PetMedicationReminder,
  PetTravelChecklistGenerator,
} from './ExpenseManagementTools';

export function ToolRenderer({ toolId }: { toolId: ToolId }) {
  switch (toolId) {
    case 'dog-age-calculator':
      return <DogAgeCalculator />;
    case 'cat-age-calculator':
      return <CatAgeCalculator />;
    case 'pet-bmi-body-condition-estimator':
      return <PetBcsEstimator />;
    case 'dog-daily-calorie-calculator':
      return <DogCalorieCalculator />;
    case 'cat-daily-calorie-calculator':
      return <CatCalorieCalculator />;
    case 'pet-water-intake-estimator':
      return <PetWaterIntakeEstimator />;
    case 'dog-food-quantity-calculator':
      return <DogFoodQuantityCalculator />;
    case 'cat-food-quantity-calculator':
      return <CatFoodQuantityCalculator />;
    case 'pet-feeding-schedule-planner':
      return <PetFeedingSchedulePlanner />;
    case 'puppy-growth-tracker':
      return <PuppyGrowthTracker />;
    case 'kitten-growth-tracker':
      return <KittenGrowthTracker />;
    case 'pet-weight-tracker':
      return <PetWeightTracker />;
    case 'monthly-pet-expense-calculator':
      return <MonthlyPetExpenseCalculator />;
    case 'annual-pet-care-cost-calculator':
      return <AnnualPetCostCalculator />;
    case 'pet-adoption-budget-calculator':
      return <PetAdoptionBudgetCalculator />;
    case 'pet-vaccination-schedule-planner':
      return <PetVaccinationPlanner />;
    case 'pet-medication-schedule-reminder':
      return <PetMedicationReminder />;
    case 'pet-travel-checklist-generator':
      return <PetTravelChecklistGenerator />;
    default:
      return null;
  }
}
