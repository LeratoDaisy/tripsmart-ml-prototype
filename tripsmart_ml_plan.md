# TripSmart Machine Learning Plan

## 1. Choose the learning type

### a) Predict flight prices
- Learning type: Supervised learning
- Task type: Regression
- Data required: Historical flight records including route, travel date, season, airline, departure time, days before departure, seats available, and final ticket price.

The target is a continuous numeric value: the expected flight price. Supervised regression can learn the relationship between the historical input features and labelled ticket prices, then use that learned relationship to predict future prices.

### b) Discover traveller groups for marketing
- Learning type: Unsupervised learning
- Task type: Clustering
- Data required: Booking frequency, destinations, average spend, trip length, booking lead time, cabin preference, season, and cancellation behaviour.

There is no predefined customer-group label. Clustering can therefore discover natural groups of travellers with similar behaviour, which TripSmart can use for targeted marketing.

### c) Flag bookings very different from normal customer behaviour
- Learning type: Unsupervised learning
- Task type: Anomaly detection
- Data required: A customer's normal booking history, including destinations, spending patterns, booking times, frequency, device/location information, and other relevant behavioural signals.

The system can learn what normal behaviour looks like for a customer and flag bookings that are unusually different. This is useful when suspicious or unusual activity does not have enough labelled examples for supervised training.

### d) Learn the best order for showing hotel options
- Learning type: Reinforcement learning
- Task type: Recommendation/ranking
- Data required: Customer context, hotel attributes, previous clicks, bookings, cancellations, satisfaction signals, and rewards such as completed bookings.

The system can learn which hotel ordering decisions produce better outcomes over time. A reward signal such as a completed booking can guide the model toward an ordering policy that improves customer engagement while balancing exploration and exploitation.

## 2. ML or deep learning?

### a) Flight price prediction
Traditional machine learning is the better starting point. Flight-price data is mainly structured/tabular data, so models such as linear regression, random forests, or gradient-boosted trees can work well without the larger datasets and computational resources usually required by deep learning. Traditional ML can also be easier to interpret when the business needs to understand which features influence price predictions.

### Landmark recognition in uploaded photos
Deep learning is recommended because image recognition requires the model to learn visual features such as shapes, textures, and object patterns. A convolutional neural network (CNN) would be a suitable model type; a vision transformer could also be used for a more advanced implementation.

## 5. Training check

The model has 97% accuracy on the training data but only 70% on the test data. This large gap suggests overfitting: the model has learned the training examples very well but does not generalise well to unseen images.

Two actions I would recommend are:

1. Reduce overfitting with techniques such as data augmentation, regularisation, early stopping, or reducing model complexity.
2. Increase and diversify the training data so it better represents the images the model will encounter in the real world. A separate validation set should be used for tuning, while the test set should remain untouched for final evaluation.
