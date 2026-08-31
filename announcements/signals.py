from django.conf import settings
from django.core.mail import send_mail
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import Announcement


@receiver(post_save, sender=Announcement)
def send_announcement_email(sender, instance, created, **kwargs):
    if not created:
        return

    # Do not send emails during database fixture loading
    if kwargs.get("raw", False):
        return

    send_mail(
        subject=f"New Announcement: {instance.title}",
        message=instance.message,
        from_email=settings.DEFAULT_FROM_EMAIL,
        recipient_list=["hackxyl58@gmail.com"],
        fail_silently=True,
    )