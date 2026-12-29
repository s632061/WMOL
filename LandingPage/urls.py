from django.urls import path
from django.views.generic import TemplateView
from . import views

app_name = "landing"

urlpatterns = [
    path("", views.home, name="home"),
    path("domains/", views.domains, name="domains"),
path("medicine/", views.medicine, name="medicine"),
path(
    "medicine/pass-interest/",
    views.pass_interest,
    name="pass_interest",
),
path("widgets/", views.widgets, name="widgets"),
    path("lifestyle/", views.lifestyle, name="lifestyle"),

    # tools
    path("tools/", views.tools_hub, name="tools_hub"),
    path("tools/hsk/", views.hsk_page, name="hsk_page"),

    path(
        "tools/hsk/privacy/",
        TemplateView.as_view(
            template_name="landing/hsk-policy.html",
            extra_context={"policy": "privacy", "policy_title": "Privacy Policy"},
        ),
        name="hsk_privacy",
    ),
    path(
        "tools/hsk/terms/",
        TemplateView.as_view(
            template_name="landing/hsk-policy.html",
            extra_context={"policy": "terms", "policy_title": "Terms of Use"},
        ),
        name="hsk_terms",
    ),

    # stripe
    path("create-checkout-session/", views.create_checkout_session, name="create_checkout_session"),
    path("stripe/webhook/", views.stripe_webhook, name="stripe_webhook"),
]
