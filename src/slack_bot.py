import os
from dotenv import load_dotenv
from slack_bolt import App
from slack_bolt.adapter.socket_mode import SocketModeHandler

load_dotenv()

app = App(token=os.environ.get("SLACK_BOT_TOKEN"))

@app.message("hello")
def message_hello(message, say):
    user = message['user']
    say(f"Hey there <@{user}>!")

@app.command("/cursor")
def handle_cursor_command(ack, respond, command):
    ack()
    respond(f"Cursor is connected! Command received: {command['text']}")

@app.event("app_mention")
def handle_mention(event, say):
    user = event['user']
    say(f"Hello <@{user}>, Cursor is listening!")

if __name__ == "__main__":
    handler = SocketModeHandler(app, os.environ.get("SLACK_APP_TOKEN"))
    print("⚡️ Cursor Slack Bot is running!")
    print("Connected to Slack workspace")
    handler.start()
