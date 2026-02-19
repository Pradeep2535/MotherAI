import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Utensils, 
  Apple, 
  Wheat, 
  Fish, 
  Milk, 
  ChevronDown,
  Droplets,
  AlertTriangle,
  Lightbulb,
  Loader2,
  MessageCircle,
  Baby,
  Heart,
  Sparkles
} from 'lucide-react';
import Usersidebar from './usersidebar';
import '../cssonly/dietplan.css';

const DietPlan = () => {
  const navigate = useNavigate();
  const [selectedStage, setSelectedStage] = useState('first');
  const [expandedMeal, setExpandedMeal] = useState(null);
  const [loading, setLoading] = useState(false);

  const stages = [
    { id: 'first', name: 'First Trimester', icon: '🌱', weeks: 'Weeks 1-12' },
    { id: 'second', name: 'Second Trimester', icon: '🌸', weeks: 'Weeks 13-27' },
    { id: 'third', name: 'Third Trimester', icon: '🍼', weeks: 'Weeks 28-40' }
  ];

  const dietPlans = {
    first: {
      title: 'First Trimester Nutrition',
      subtitle: 'Foundation for Growth',
      icon: '🌱',
      description: 'During the first trimester, focus on nutrient-dense foods that support early fetal development. Combat morning sickness with small, frequent meals.',
      keyNutrients: [
        { name: 'Folic Acid', amount: '600-800mcg', purpose: 'Prevents neural tube defects', sources: ['Leafy greens', 'Fortified cereals', 'Beans'] },
        { name: 'Iron', amount: '27mg', purpose: 'Supports increased blood volume', sources: ['Lean meat', 'Spinach', 'Lentils'] },
        { name: 'Vitamin B6', amount: '1.9mg', purpose: 'Reduces nausea and supports development', sources: ['Bananas', 'Chicken', 'Potatoes'] },
        { name: 'Zinc', amount: '11mg', purpose: 'Supports cell division and growth', sources: ['Nuts', 'Whole grains', 'Dairy'] }
      ],
      mealPlan: {
        breakfast: [
          { item: 'Whole grain toast with avocado', calories: 280, nutrients: 'Rich in healthy fats and fiber' },
          { item: 'Greek yogurt with berries', calories: 200, nutrients: 'Protein, calcium, and antioxidants' },
          { item: 'Ginger tea with crackers', calories: 80, nutrients: 'Helps with morning sickness' }
        ],
        lunch: [
          { item: 'Quinoa salad with grilled chicken', calories: 450, nutrients: 'Complete protein and iron' },
          { item: 'Lentil soup with whole grain bread', calories: 380, nutrients: 'Fiber, iron, and folate' },
          { item: 'Mixed vegetable wrap', calories: 320, nutrients: 'Vitamins and minerals' }
        ],
        dinner: [
          { item: 'Baked salmon with asparagus', calories: 420, nutrients: 'Omega-3 and folate rich' },
          { item: 'Lean beef stir-fry with vegetables', calories: 480, nutrients: 'Iron and zinc boost' },
          { item: 'Grilled tofu with brown rice', calories: 350, nutrients: 'Plant protein and fiber' }
        ],
        snacks: [
          { item: 'Apple slices with almond butter', calories: 180, nutrients: 'Natural sugars and healthy fats' },
          { item: 'Trail mix with dried fruits', calories: 200, nutrients: 'Energy and micronutrients' },
          { item: 'Cottage cheese with cucumber', calories: 120, nutrients: 'Protein and hydration' }
        ]
      },
      tips: [
        'Eat small, frequent meals to manage nausea',
        'Stay hydrated with water and herbal teas',
        'Avoid strong-smelling foods if they trigger nausea',
        'Take prenatal vitamins with food to reduce stomach upset',
        'Listen to your body and rest when needed'
      ],
      foodsToAvoid: ['Raw fish', 'Unpasteurized dairy', 'Deli meats', 'High-mercury fish', 'Raw eggs', 'Alcohol']
    },
    second: {
      title: 'Second Trimester Nutrition',
      subtitle: 'Building Strength',
      icon: '🌸',
      description: 'The second trimester is often called the "golden period" of pregnancy. Focus on calcium for bone development and protein for muscle growth.',
      keyNutrients: [
        { name: 'Calcium', amount: '1000mg', purpose: 'Builds baby\'s bones and teeth', sources: ['Dairy', 'Leafy greens', 'Fortified foods'] },
        { name: 'Protein', amount: '75-100g', purpose: 'Supports tissue growth', sources: ['Eggs', 'Fish', 'Legumes'] },
        { name: 'Vitamin D', amount: '600IU', purpose: 'Helps absorb calcium', sources: ['Sunlight', 'Fortified milk', 'Fatty fish'] },
        { name: 'Omega-3', amount: '200-300mg', purpose: 'Brain and eye development', sources: ['Salmon', 'Walnuts', 'Flaxseed'] }
      ],
      mealPlan: {
        breakfast: [
          { item: 'Scrambled eggs with spinach', calories: 320, nutrients: 'Protein, iron, and folate' },
          { item: 'Oatmeal with walnuts and banana', calories: 380, nutrients: 'Omega-3 and potassium' },
          { item: 'Smoothie with milk and berries', calories: 280, nutrients: 'Calcium and antioxidants' }
        ],
        lunch: [
          { item: 'Grilled fish with sweet potato', calories: 480, nutrients: 'Omega-3 and vitamin A' },
          { item: 'Bean burrito bowl', calories: 520, nutrients: 'Protein, fiber, and iron' },
          { item: 'Chicken Caesar salad', calories: 420, nutrients: 'Protein and calcium' }
        ],
        dinner: [
          { item: 'Lamb chops with roasted vegetables', calories: 550, nutrients: 'Iron and B vitamins' },
          { item: 'Shrimp pasta with garlic sauce', calories: 490, nutrients: 'Protein and healthy carbs' },
          { item: 'Stuffed bell peppers with ground turkey', calories: 430, nutrients: 'Lean protein and vitamins' }
        ],
        snacks: [
          { item: 'Cheese and whole grain crackers', calories: 200, nutrients: 'Calcium and fiber' },
          { item: 'Hummus with carrot sticks', calories: 160, nutrients: 'Protein and beta-carotene' },
          { item: 'Yogurt parfait with granola', calories: 240, nutrients: 'Probiotics and calcium' }
        ]
      },
      tips: [
        'Increase calorie intake by about 300-350 calories per day',
        'Include calcium-rich foods in every meal',
        'Eat protein with each meal for sustained energy',
        'Stay active with appropriate pregnancy exercises',
        'Continue taking prenatal vitamins'
      ],
      foodsToAvoid: ['Raw fish', 'Unpasteurized dairy', 'Deli meats', 'Excess caffeine', 'Raw sprouts', 'Alcohol']
    },
    third: {
      title: 'Third Trimester Nutrition',
      subtitle: 'Final Preparations',
      icon: '🍼',
      description: 'In the final stretch, focus on iron to prevent anemia, fiber to combat constipation, and foods that support brain development.',
      keyNutrients: [
        { name: 'Iron', amount: '27mg+', purpose: 'Prevents anemia before delivery', sources: ['Red meat', 'Beans', 'Fortified cereals'] },
        { name: 'DHA', amount: '200-300mg', purpose: 'Final brain development', sources: ['Fatty fish', 'DHA supplements', 'Eggs'] },
        { name: 'Fiber', amount: '25-30g', purpose: 'Prevents constipation', sources: ['Fruits', 'Vegetables', 'Whole grains'] },
        { name: 'Magnesium', amount: '360mg', purpose: 'Reduces leg cramps', sources: ['Nuts', 'Seeds', 'Dark chocolate'] }
      ],
      mealPlan: {
        breakfast: [
          { item: 'Iron-fortified cereal with milk', calories: 350, nutrients: 'Iron and calcium boost' },
          { item: 'Whole grain pancakes with berries', calories: 420, nutrients: 'Fiber and antioxidants' },
          { item: 'Egg and cheese breakfast sandwich', calories: 380, nutrients: 'Protein and calcium' }
        ],
        lunch: [
          { item: 'Black bean soup with cornbread', calories: 480, nutrients: 'Iron, fiber, and protein' },
          { item: 'Turkey and avocado sandwich', calories: 420, nutrients: 'Lean protein and healthy fats' },
          { item: 'Mediterranean salad with feta', calories: 380, nutrients: 'Calcium and vegetables' }
        ],
        dinner: [
          { item: 'Grilled steak with broccoli', calories: 520, nutrients: 'Iron and vitamin C for absorption' },
          { item: 'Baked chicken with quinoa', calories: 480, nutrients: 'Complete protein and fiber' },
          { item: 'Fish tacos with cabbage slaw', calories: 440, nutrients: 'DHA and fiber' }
        ],
        snacks: [
          { item: 'Dark chocolate with almonds', calories: 200, nutrients: 'Magnesium and iron' },
          { item: 'Fruit smoothie with spinach', calories: 220, nutrients: 'Iron and vitamins' },
          { item: 'Edamame with sea salt', calories: 150, nutrients: 'Protein and fiber' }
        ]
      },
      tips: [
        'Eat smaller, more frequent meals as baby takes up more space',
        'Focus on iron-rich foods paired with vitamin C',
        'Stay well-hydrated to reduce swelling',
        'Avoid lying down immediately after eating',
        'Prepare freezer meals for postpartum recovery'
      ],
      foodsToAvoid: ['Raw fish', 'Unpasteurized dairy', 'Deli meats', 'Large amounts of licorice', 'Herbal teas without doctor approval', 'Alcohol']
    }
  };

  const currentPlan = dietPlans[selectedStage];

  const toggleMeal = (mealType) => {
    setExpandedMeal(expandedMeal === mealType ? null : mealType);
  };

  return (
    <div className="diet-plan-container">
      <div className="diet-plan-layout">
        <Usersidebar />
        
        <div className="diet-plan-content">
          {/* Header */}
          <div className="diet-plan-header">
            <div className="header-content">
              <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} />
                Back
              </button>
              <div className="header-title">
                <div className="header-icon">
                  <Utensils size={32} />
                </div>
                <div>
                  <h1>Pregnancy Diet Plan</h1>
                  <p>Personalized nutrition for you and your baby</p>
                </div>
              </div>
            </div>
          </div>

          {/* Stage Selector */}
          <div className="stage-selector">
            {stages.map((stage) => (
              <button
                key={stage.id}
                className={`stage-btn ${selectedStage === stage.id ? 'active' : ''}`}
                onClick={() => {
                  setSelectedStage(stage.id);
                  setExpandedMeal(null);
                }}
              >
                <span className="stage-icon">{stage.icon}</span>
                <div>
                  <span className="stage-name">{stage.name}</span>
                  <span className="stage-weeks">{stage.weeks}</span>
                </div>
              </button>
            ))}
          </div>

          {/* Main Content */}
          {loading ? (
            <div className="loading-state">
              <Loader2 size={40} className="spinning" />
              <p>Loading your personalized plan...</p>
            </div>
          ) : (
            <div className="diet-main-content">
              {/* Plan Header */}
              <div className="plan-header">
                <span className="plan-icon">{currentPlan.icon}</span>
                <div className="plan-info">
                  <h2>{currentPlan.title}</h2>
                  <p className="plan-subtitle">{currentPlan.subtitle}</p>
                </div>
              </div>
              
              <p className="plan-description">{currentPlan.description}</p>

              {/* Key Nutrients */}
              <div className="section nutrients-section">
                <h3><Heart size={20} /> Key Nutrients</h3>
                <div className="nutrients-grid">
                  {currentPlan.keyNutrients.map((nutrient, idx) => (
                    <div key={idx} className="nutrient-card">
                      <div className="nutrient-header">
                        <span className="nutrient-name">{nutrient.name}</span>
                        <span className="nutrient-amount">{nutrient.amount}</span>
                      </div>
                      <p className="nutrient-purpose">{nutrient.purpose}</p>
                      <div className="nutrient-sources">
                        {nutrient.sources.map((source, sIdx) => (
                          <span key={sIdx} className="source-tag">{source}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Meal Plan */}
              <div className="section meal-plan-section">
                <h3><Utensils size={20} /> Daily Meal Plan</h3>
                
                {['breakfast', 'lunch', 'dinner', 'snacks'].map((mealType) => (
                  <div key={mealType} className="meal-category">
                    <button 
                      className={`meal-header ${expandedMeal === mealType ? 'expanded' : ''}`}
                      onClick={() => toggleMeal(mealType)}
                    >
                      <div className="meal-type" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px'}}>
                        {mealType === 'breakfast' && <Apple size={18} style={{color: '#e74c3c'}} />}
                        {mealType === 'lunch' && <Wheat size={18} style={{color: '#f39c12'}} />}
                        {mealType === 'dinner' && <Fish size={18} style={{color: '#3498db'}} />}
                        {mealType === 'snacks' && <Milk size={18} style={{color: '#9b59b6'}} />}
                        <h3 style={{color: '#2c3e50', margin: 0}}>{mealType.charAt(0).toUpperCase() + mealType.slice(1)}</h3>
                      </div>
                      <ChevronDown size={18} className={`chevron ${expandedMeal === mealType ? 'rotated' : ''}`} />
                    </button>
                    
                    {/* Preview when collapsed
                    {expandedMeal !== mealType && (
                      <div className="meal-preview">
                        {currentPlan.mealPlan[mealType].slice(0, 2).map((meal, idx) => (
                          <span key={idx} className="preview-item">{meal.item}</span>
                        ))}
                        {currentPlan.mealPlan[mealType].length > 2 && (
                          <span className="preview-more">+{currentPlan.mealPlan[mealType].length - 2} more</span>
                        )}
                      </div>
                    )} */}
                    
                    {/* Full content when expanded */}
                    {expandedMeal === mealType && (
                      <div className="meal-items">
                        {currentPlan.mealPlan[mealType].map((meal, idx) => (
                          <div key={idx} className="meal-item">
                            <div className="meal-item-header">
                              <span className="meal-name">{meal.item}</span>
                              <span className="meal-calories">{meal.calories} cal</span>
                            </div>
                            <p className="meal-nutrients">{meal.nutrients}</p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Tips */}
              <div className="section tips-section">
                <h3><Lightbulb size={20} /> Nutrition Tips</h3>
                <ul className="tips-list">
                  {currentPlan.tips.map((tip, idx) => (
                    <li key={idx}>
                      <Sparkles size={16} className="tip-icon" />
                      {tip}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Foods to Avoid */}
              <div className="section avoid-section">
                <h3><AlertTriangle size={20} /> Foods to Avoid</h3>
                <div className="avoid-tags">
                  {currentPlan.foodsToAvoid.map((food, idx) => (
                    <span key={idx} className="avoid-tag">{food}</span>
                  ))}
                </div>
              </div>

              {/* Hydration Reminder */}
              <div className="hydration-reminder">
                <Droplets size={32} />
                <div>
                  <strong>Stay Hydrated!</strong>
                  <p>Aim for 8-10 glasses of water daily. Proper hydration supports amniotic fluid levels and helps prevent constipation.</p>
                </div>
              </div>
            </div>
          )}

          {/* Chat Button */}
          <button className="chat-toggle-btn" onClick={() => navigate('/chat-with-ai')}>
            <MessageCircle size={20} />
            Ask AI Assistant
          </button>
        </div>
      </div>
    </div>
  );
};

export default DietPlan;
