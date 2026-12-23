import React from 'react';
import { ToolId } from '../../data/tools';
import { CurrencyCode, WeightUnit } from '../../utils/petCalculations';
import {
  PetHealthRecordOrganizer,
  PetVaccinationTracker,
  PetMedicationSchedulePlanner,
  PetSymptomJournal,
  PetVetVisitPlanner,
} from './PetHealthSuite';
import {
  DogAgeTool,
  DogFoodTool,
  DogWeightTrackerTool,
  DogPregnancyTool,
  DogWalkingPlannerTool,
  CatAgeTool,
  CatFoodTool,
  CatWeightTrackerTool,
  CatLitterCostTool,
  CatCarePlannerTool,
} from './DogCatSuite';
import {
  PetCalorieTool,
  PetFeedingScheduleTool,
  PetFoodCostTool,
  PetWaterTool,
  PetTreatTool,
  PetGroomingTool,
  PetBathingTool,
  PetExerciseTool,
  PetActivityTrackerTool,
  PetWeightGoalTool,
  PetMonthlyBudgetTool,
  PetAnnualExpenseTool,
  PetAdoptionCostTool,
  PetInsuranceBudgetTool,
  PetTravelChecklistTool,
} from './NutritionGroomingFinanceSuite';

export function ToolRenderer({
  toolId,
  defaultCurrency = 'USD',
  defaultWeightUnit = 'kg',
}: {
  toolId: ToolId;
  defaultCurrency?: CurrencyCode;
  defaultWeightUnit?: WeightUnit;
}) {
  switch (toolId) {
    // 1–5 Pet Health
    case 'pet-health-record-organizer':
      return <PetHealthRecordOrganizer />;
    case 'pet-vaccination-tracker':
      return <PetVaccinationTracker />;
    case 'pet-medication-schedule-planner':
      return <PetMedicationSchedulePlanner />;
    case 'pet-symptom-journal':
      return <PetSymptomJournal />;
    case 'pet-vet-visit-planner':
      return <PetVetVisitPlanner />;
    // 6–10 Dog Tools
    case 'dog-age-calculator':
      return <DogAgeTool />;
    case 'dog-food-calculator':
      return <DogFoodTool />;
    case 'dog-weight-tracker':
      return <DogWeightTrackerTool defaultUnit={defaultWeightUnit} />;
    case 'dog-pregnancy-calculator':
      return <DogPregnancyTool />;
    case 'dog-walking-planner':
      return <DogWalkingPlannerTool />;
    // 11–15 Cat Tools
    case 'cat-age-calculator':
      return <CatAgeTool />;
    case 'cat-food-calculator':
      return <CatFoodTool />;
    case 'cat-weight-tracker':
      return <CatWeightTrackerTool defaultUnit={defaultWeightUnit} />;
    case 'cat-litter-cost-calculator':
      return <CatLitterCostTool defaultCurrency={defaultCurrency} />;
    case 'cat-care-planner':
      return <CatCarePlannerTool />;
    // 16–20 Nutrition & Feeding
    case 'pet-calorie-calculator':
      return <PetCalorieTool defaultUnit={defaultWeightUnit} />;
    case 'pet-feeding-schedule-planner':
      return <PetFeedingScheduleTool />;
    case 'pet-food-cost-calculator':
      return <PetFoodCostTool defaultCurrency={defaultCurrency} />;
    case 'pet-water-intake-estimator':
      return <PetWaterTool defaultUnit={defaultWeightUnit} />;
    case 'pet-treat-portion-calculator':
      return <PetTreatTool />;
    // 21–25 Grooming & Activity
    case 'pet-grooming-schedule-planner':
      return <PetGroomingTool />;
    case 'pet-bathing-schedule-planner':
      return <PetBathingTool />;
    case 'pet-exercise-planner':
      return <PetExerciseTool />;
    case 'pet-activity-tracker':
      return <PetActivityTrackerTool />;
    case 'pet-weight-goal-tracker':
      return <PetWeightGoalTool defaultUnit={defaultWeightUnit} />;
    // 26–30 Finance & Planning
    case 'pet-monthly-budget-calculator':
      return <PetMonthlyBudgetTool defaultCurrency={defaultCurrency} />;
    case 'pet-annual-expense-calculator':
      return <PetAnnualExpenseTool defaultCurrency={defaultCurrency} />;
    case 'pet-adoption-cost-calculator':
      return <PetAdoptionCostTool defaultCurrency={defaultCurrency} />;
    case 'pet-insurance-budget-estimator':
      return <PetInsuranceBudgetTool defaultCurrency={defaultCurrency} />;
    case 'pet-travel-checklist-planner':
      return <PetTravelChecklistTool />;
    default:
      return null;
  }
}
