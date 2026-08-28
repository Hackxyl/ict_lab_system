from django.contrib import messages
from django.core.mail import send_mail
from django.conf import settings
from django.shortcuts import render,redirect
from django.utils import timezone
from datetime import timedelta

from accounts.models import User
from bookings.models import Booking
from computers.models import Computer


# =========================
# ANALYTICS (REUSABLE LOGIC)
# =========================

def user_month_trend():
    today = timezone.now()

    current_users = User.objects.filter(
        date_joined__year=today.year,
        date_joined__month=today.month
    ).count()

    first_day = today.replace(day=1)
    previous_month = first_day - timedelta(days=1)

    previous_users = User.objects.filter(
        date_joined__year=previous_month.year,
        date_joined__month=previous_month.month
    ).count()

    if previous_users == 0:
        return 100 if current_users > 0 else 0

    return round(((current_users - previous_users) / previous_users) * 100, 1)


def booking_trend():
    today = timezone.now().date()
    yesterday = today - timedelta(days=1)

    today_count = Booking.objects.filter(date=today).count()
    yesterday_count = Booking.objects.filter(date=yesterday).count()

    if yesterday_count == 0:
        return 100 if today_count > 0 else 0

    return round(((today_count - yesterday_count) / yesterday_count) * 100, 1)


# =========================
# LANDING PAGE
# =========================

def home(request):
    context = {
        "total_users": User.objects.count(),
        "total_computers": Computer.objects.count(),
        "total_bookings": Booking.objects.count(),
        "available_computers": Computer.objects.filter(status="available").count(),

        "user_trend": user_month_trend(),
        "booking_trend": booking_trend(),
    }
    return render(request, "landing.html", context)


# =========================
# STATIC PAGES
# =========================

def about(request):
    return render(request, "about.html")


# =========================
# CONTACT PAGE
# =========================


def contact(request):

    if request.method == "POST":

        name = request.POST.get("name", "").strip()
        email = request.POST.get("email", "").strip()
        subject = request.POST.get("subject", "").strip()
        message = request.POST.get("message", "").strip()


        # =========================
        # VALIDATION
        # =========================

        if not name or not email or not subject or not message:

            messages.error(
                request,
                "Please complete all required fields."
            )

            return redirect("contact")


        try:

            email_body = f"""
New Contact Message — Kiangini ICT Centre

Name:
{name}

Email:
{email}

Subject:
{subject}

Message:
{message}
"""


            send_mail(

                subject=f"Kiangini ICT Centre — {subject}",

                message=email_body,

                from_email=settings.DEFAULT_FROM_EMAIL,

                recipient_list=[
                    settings.EMAIL_HOST_USER
                ],

                fail_silently=False,

            )


            messages.success(
                request,
                "Your message has been sent successfully. "
                "Our ICT team will get back to you soon."
            )


        except Exception as e:

            print("CONTACT EMAIL ERROR:", e)

            messages.error(
                request,
                "We could not send your message at the moment. "
                "Please try again later."
            )


        return redirect("contact")


    return render(
        request,
        "contact.html"
    )


def features(request):
    return render(request, "features.html")


# =========================
# SERVICES PAGES
# =========================

def network_support(request):
    return render(request, "services/network_support.html")


def system_admin(request):
    return render(request, "services/system_admin.html")


def ict_training(request):
    return render(request, "services/ict_training.html")


def helpdesk(request):
    return render(request, "services/helpdesk.html")


def computer_packages(request):
    return render(request, "services/computer_packages.html")