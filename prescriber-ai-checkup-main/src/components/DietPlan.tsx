
import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Utensils, Apple, Droplets, Activity } from 'lucide-react';

interface DietPlanProps {
  data: any;
}

const DietPlan: React.FC<DietPlanProps> = ({ data }) => {
  const dietRecommendations = {
    breakfast: [
      { item: "Oatmeal with berries", calories: 300, sodium: "Low", benefits: ["Fiber rich", "Heart healthy"] },
      { item: "Greek yogurt with nuts", calories: 250, sodium: "Low", benefits: ["Protein", "Probiotics"] }
    ],
    lunch: [
      { item: "Grilled chicken salad", calories: 400, sodium: "Low", benefits: ["Lean protein", "Vitamins"] },
      { item: "Quinoa vegetable bowl", calories: 350, sodium: "Very Low", benefits: ["Complete protein", "Fiber"] }
    ],
    dinner: [
      { item: "Baked salmon with vegetables", calories: 450, sodium: "Low", benefits: ["Omega-3", "Anti-inflammatory"] },
      { item: "Lentil soup with whole grain bread", calories: 380, sodium: "Low", benefits: ["Plant protein", "Fiber"] }
    ]
  };

  const nutritionalGoals = [
    { nutrient: "Sodium", current: "2400mg", target: "<2000mg", status: "reduce" },
    { nutrient: "Potassium", current: "2800mg", target: "3500mg", status: "increase" },
    { nutrient: "Fiber", current: "18g", target: "25g", status: "increase" },
    { nutrient: "Saturated Fat", current: "15g", target: "<10g", status: "reduce" }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Utensils className="h-5 w-5" />
            Personalized Diet Plan
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {Object.entries(dietRecommendations).map(([meal, items]) => (
              <div key={meal} className="space-y-3">
                <h3 className="font-semibold capitalize text-lg">{meal}</h3>
                {items.map((food, index) => (
                  <div key={index} className="border rounded-lg p-3 space-y-2">
                    <h4 className="font-medium">{food.item}</h4>
                    <div className="text-sm text-gray-600">
                      <p>{food.calories} calories • {food.sodium} sodium</p>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {food.benefits.map((benefit, i) => (
                        <Badge key={i} variant="secondary" className="text-xs">
                          {benefit}
                        </Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5" />
            Nutritional Goals & Progress
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {nutritionalGoals.map((goal, index) => (
              <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{goal.nutrient}</h4>
                  <p className="text-sm text-gray-600">
                    Current: {goal.current} → Target: {goal.target}
                  </p>
                </div>
                <Badge 
                  variant={goal.status === 'reduce' ? 'destructive' : 'default'}
                  className={goal.status === 'increase' ? 'bg-green-100 text-green-800' : ''}
                >
                  {goal.status === 'reduce' ? 'Reduce' : 'Increase'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Droplets className="h-5 w-5" />
            Hydration & Supplements
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Daily Hydration</h4>
              <p className="text-sm text-gray-600 mb-2">
                Target: 8-10 glasses of water daily
              </p>
              <div className="flex gap-2">
                <Badge variant="outline">🥛 Water</Badge>
                <Badge variant="outline">🍵 Herbal Tea</Badge>
                <Badge variant="outline">🥤 Low-sodium broth</Badge>
              </div>
            </div>
            
            <div className="border rounded-lg p-4">
              <h4 className="font-semibold mb-2">Recommended Supplements</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Omega-3</span>
                  <Badge variant="secondary">1000mg daily</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Magnesium</span>
                  <Badge variant="secondary">200mg daily</Badge>
                </div>
                <div className="flex justify-between">
                  <span>Vitamin D</span>
                  <Badge variant="secondary">1000 IU daily</Badge>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default DietPlan;
