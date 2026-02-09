from __future__ import annotations

from typing import List

from models.schemas import EducationContext, EducationResponse, EducationTopic


def _volatility_topics() -> List[EducationTopic]:
    return [
        EducationTopic(
            id="volatility-intro",
            title="What is volatility?",
            summary="Volatility is a way of describing how much a price tends to move around over time.",
            bullets=[
                "High volatility means prices move up and down a lot in a short period.",
                "Low volatility means prices change more gradually and predictably.",
                "Volatility is often measured using the standard deviation of returns.",
            ],
        ),
        EducationTopic(
            id="volatility-why-it-matters",
            title="Why does volatility matter?",
            summary="Volatility is one way to think about how 'bumpy' the ride of an investment might be.",
            bullets=[
                "More volatile investments can produce bigger gains but also bigger losses.",
                "Lower volatility can feel more comfortable but may offer smaller swings.",
                "Understanding volatility can help you align investments with your comfort level.",
            ],
        ),
    ]


def _risk_topics() -> List[EducationTopic]:
    return [
        EducationTopic(
            id="risk-vs-reward",
            title="Risk and potential reward",
            summary="Risk is the possibility that an investment's value will differ from what you expect.",
            bullets=[
                "Higher potential reward usually comes with higher risk.",
                "Risk can show up as price drops, missed expectations, or long recovery times.",
                "There is no way to remove risk entirely, but you can learn to understand and manage it.",
            ],
        ),
        EducationTopic(
            id="risk-categories",
            title="Simple risk categories",
            summary="Labels like 'Low', 'Medium', and 'High' risk are shortcuts, not guarantees.",
            bullets=[
                "They usually summarize how volatile something has been in the past.",
                "They do not tell you what will happen next.",
                "Different people may experience the same risk level differently based on their situation.",
            ],
        ),
    ]


def _trend_topics() -> List[EducationTopic]:
    return [
        EducationTopic(
            id="trend-intro",
            title="What is a trend?",
            summary="A trend is the general direction that prices have been moving over a period of time.",
            bullets=[
                "Uptrends mean prices have generally moved higher over the chosen window.",
                "Downtrends mean prices have generally moved lower.",
                "Sideways trends mean prices have mostly moved within a range.",
            ],
        ),
        EducationTopic(
            id="trend-forecasting",
            title="Trend forecasting as a learning tool",
            summary="Forecasting models try to extend past trends into the near future.",
            bullets=[
                "Models use historical data and assumptions to make estimates.",
                "They can be useful for learning how different patterns look.",
                "They cannot guarantee what will happen next in real markets.",
            ],
        ),
    ]


def _diversification_topics() -> List[EducationTopic]:
    return [
        EducationTopic(
            id="diversification-basics",
            title="What is diversification?",
            summary="Diversification is the idea of not putting all your eggs in one basket.",
            bullets=[
                "Owning a mix of different types of investments can spread risk.",
                "If one investment struggles, others may behave differently.",
                "Diversification does not eliminate risk, but it can smooth out the impact of surprises.",
            ],
        ),
        EducationTopic(
            id="diversification-limits",
            title="What diversification cannot do",
            summary="Diversification helps manage, not remove, risk.",
            bullets=[
                "In broad market downturns, many investments can fall together.",
                "Too much diversification can make it hard to track what you own.",
                "The goal is usually 'enough variety to avoid being concentrated in one idea'.",
            ],
        ),
    ]


def get_education_content(context: EducationContext | None) -> EducationResponse:
    """
    Return educational topics for a given context. If no context is provided,
    return a mix of popular topics.
    """
    if context is None:
        topics: List[EducationTopic] = [
            *_volatility_topics()[:1],
            *_risk_topics()[:1],
            *_trend_topics()[:1],
            *_diversification_topics()[:1],
        ]
        return EducationResponse(context=None, topics=topics)

    if context == EducationContext.volatility:
        topics = _volatility_topics()
    elif context == EducationContext.risk:
        topics = _risk_topics()
    elif context == EducationContext.trend:
        topics = _trend_topics()
    elif context == EducationContext.diversification:
        topics = _diversification_topics()
    else:
        topics = []

    return EducationResponse(context=context, topics=topics)

