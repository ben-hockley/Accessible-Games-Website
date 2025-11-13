function list_child_processes () {
    local ppid=$1;
    local current_children=$(pgrep -P $ppid);
    local local_child;
    if [ $? -eq 0 ];
    then
        for current_child in $current_children
        do
          local_child=$current_child;
          list_child_processes $local_child;
          echo $local_child;
        done;
    else
      return 0;
    fi;
}

ps 46962;
while [ $? -eq 0 ];
do
  sleep 1;
  ps 46962 > /dev/null;
done;

for child in $(list_child_processes 46963);
do
  echo killing $child;
  kill -s KILL $child;
done;
rm /Users/williamhewston/UniCode/Y3/AccessibleGames/react-project/AccessibleGamesWebsite/AccessibleGamesWebsite.Server/bin/Debug/net9.0/7c512db5e07844ea91fc64cda5cb1334.sh;
